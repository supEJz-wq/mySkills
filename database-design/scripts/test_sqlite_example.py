"""In-memory teaching-fixture tests, not an application/database security audit.

No database path/URL is accepted. All connections are literal :memory: targets.
SQLite grants/RLS, production migrations and competing-engine behavior are not tested.
"""
from pathlib import Path
import sqlite3
import unittest

SCHEMA = (Path(__file__).resolve().parents[1] / "examples" / "sqlite-integrity.sql").read_text(encoding="utf-8")


def connection():
    db = sqlite3.connect(":memory:")
    db.execute("PRAGMA foreign_keys = ON")
    if db.execute("PRAGMA foreign_keys").fetchone()[0] != 1:
        db.close()
        raise RuntimeError("Foreign-key enforcement is required for this fixture")
    return db


def illustrative_transfer(db, tenant, operation, source, destination, units):
    """A fixture-only atomic effect; real auth, payload reuse and policy are absent."""
    with db:
        db.execute(
            "INSERT INTO transfers (tenant_id, operation_id, source_id, destination_id, units) VALUES (?, ?, ?, ?, ?)",
            (tenant, operation, source, destination, units),
        )
        changed = db.execute(
            "UPDATE accounts SET credit_units = credit_units - ? WHERE tenant_id = ? AND account_id = ? AND credit_units >= ?",
            (units, tenant, source, units),
        ).rowcount
        if changed != 1:
            raise ValueError("Synthetic insufficient credit")
        changed = db.execute(
            "UPDATE accounts SET credit_units = credit_units + ? WHERE tenant_id = ? AND account_id = ?",
            (units, tenant, destination),
        ).rowcount
        if changed != 1:
            raise ValueError("Synthetic destination not found")


class IntegrityExampleTests(unittest.TestCase):
    def setUp(self):
        self.db = connection()
        self.addCleanup(self.db.close)
        self.db.executescript(SCHEMA)
        with self.db:
            self.db.executemany("INSERT INTO tenants (tenant_id, label) VALUES (?, ?)", [("A", "Synthetic A"), ("B", "Synthetic B")])
            self.db.executemany(
                "INSERT INTO accounts (tenant_id, account_id, label, credit_units) VALUES (?, ?, ?, ?)",
                [("A", "source", "Source", 100), ("A", "destination", "Destination", 20), ("B", "foreign", "Other tenant", 40)],
            )

    def balance(self, tenant, account):
        return self.db.execute("SELECT credit_units FROM accounts WHERE tenant_id = ? AND account_id = ?", (tenant, account)).fetchone()[0]

    def test_foreign_keys_are_enabled_per_connection(self):
        self.assertEqual(self.db.execute("PRAGMA foreign_keys").fetchone()[0], 1)
        other = connection()
        self.addCleanup(other.close)
        self.assertEqual(other.execute("PRAGMA foreign_keys").fetchone()[0], 1)

    def test_required_key_is_not_nullable(self):
        with self.assertRaises(sqlite3.IntegrityError), self.db:
            self.db.execute("INSERT INTO tenants (tenant_id, label) VALUES (?, ?)", (None, "Missing identity"))

    def test_duplicate_account_identity_is_rejected(self):
        with self.assertRaises(sqlite3.IntegrityError), self.db:
            self.db.execute("INSERT INTO accounts (tenant_id, account_id, label, credit_units) VALUES (?, ?, ?, ?)", ("A", "source", "Duplicate", 1))

    def test_orphan_account_is_rejected(self):
        with self.assertRaises(sqlite3.IntegrityError), self.db:
            self.db.execute("INSERT INTO accounts (tenant_id, account_id, label, credit_units) VALUES (?, ?, ?, ?)", ("missing", "id", "Orphan", 1))

    def test_negative_credit_is_rejected(self):
        with self.assertRaises(sqlite3.IntegrityError), self.db:
            self.db.execute("UPDATE accounts SET credit_units = ? WHERE tenant_id = ? AND account_id = ?", (-1, "A", "source"))

    def test_strict_integer_storage_rejects_uncoercible_text(self):
        with self.assertRaises(sqlite3.IntegrityError), self.db:
            self.db.execute("UPDATE accounts SET credit_units = ? WHERE tenant_id = ? AND account_id = ?", ("not-an-integer", "A", "source"))

    def test_tenant_consistent_reference_rejects_foreign_account(self):
        with self.assertRaises(sqlite3.IntegrityError):
            illustrative_transfer(self.db, "A", "op-foreign", "source", "foreign", 10)
        self.assertEqual(self.balance("A", "source"), 100)
        self.assertEqual(self.balance("B", "foreign"), 40)

    def test_positive_distinct_transfer_rules(self):
        for units, destination in [(0, "destination"), (-1, "destination"), (1, "source")]:
            with self.subTest(units=units, destination=destination), self.assertRaises(sqlite3.IntegrityError):
                illustrative_transfer(self.db, "A", f"invalid-{units}-{destination}", "source", destination, units)

    def test_transfer_changes_both_accounts_and_one_record(self):
        illustrative_transfer(self.db, "A", "op-ok", "source", "destination", 10)
        self.assertEqual((self.balance("A", "source"), self.balance("A", "destination")), (90, 30))
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM transfers").fetchone()[0], 1)

    def test_duplicate_operation_does_not_repeat_the_effect(self):
        illustrative_transfer(self.db, "A", "op-repeat", "source", "destination", 10)
        with self.assertRaises(sqlite3.IntegrityError):
            illustrative_transfer(self.db, "A", "op-repeat", "source", "destination", 10)
        self.assertEqual((self.balance("A", "source"), self.balance("A", "destination")), (90, 30))

    def test_insufficient_credit_rolls_back_operation_record(self):
        with self.assertRaises(ValueError):
            illustrative_transfer(self.db, "A", "op-too-large", "source", "destination", 101)
        self.assertEqual(self.balance("A", "source"), 100)
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM transfers").fetchone()[0], 0)

    def test_partial_failure_rolls_back_both_writes(self):
        with self.assertRaises(sqlite3.IntegrityError), self.db:
            self.db.execute("UPDATE accounts SET credit_units = credit_units - ? WHERE tenant_id = ? AND account_id = ?", (10, "A", "source"))
            self.db.execute("UPDATE accounts SET credit_units = ? WHERE tenant_id = ? AND account_id = ?", (-1, "A", "destination"))
        self.assertEqual((self.balance("A", "source"), self.balance("A", "destination")), (100, 20))

    def test_bound_sql_looking_value_remains_literal(self):
        label = "sample'); DROP TABLE accounts; --"
        with self.db:
            self.db.execute("UPDATE accounts SET label = ? WHERE tenant_id = ? AND account_id = ?", (label, "A", "source"))
        self.assertEqual(self.db.execute("SELECT label FROM accounts WHERE tenant_id = ? AND account_id = ?", ("A", "source")).fetchone()[0], label)
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM accounts").fetchone()[0], 3)

    def test_parent_delete_is_restricted(self):
        with self.assertRaises(sqlite3.IntegrityError), self.db:
            self.db.execute("DELETE FROM tenants WHERE tenant_id = ?", ("A",))

    def test_catalog_and_foreign_key_checks_match_fixture(self):
        objects = {row[0] for row in self.db.execute("SELECT name FROM sqlite_schema WHERE type = 'table'")}
        self.assertEqual(objects, {"tenants", "accounts", "transfers"})
        self.assertEqual(self.db.execute("PRAGMA foreign_key_check").fetchall(), [])
        self.assertEqual(self.db.execute("PRAGMA integrity_check").fetchone()[0], "ok")

    def test_unfiltered_read_is_not_tenant_authorization(self):
        # Explicitly demonstrate the boundary: the fixture supplies no RLS/auth layer.
        self.assertEqual(self.db.execute("SELECT COUNT(DISTINCT tenant_id) FROM accounts").fetchone()[0], 2)

    def test_destination_integer_overflow_rolls_back_entire_transfer(self):
        with self.db:
            self.db.execute("UPDATE accounts SET credit_units = ? WHERE tenant_id = ? AND account_id = ?", (2**63 - 1, "A", "destination"))
        with self.assertRaises(sqlite3.IntegrityError):
            illustrative_transfer(self.db, "A", "op-overflow", "source", "destination", 1)
        self.assertEqual(self.balance("A", "source"), 100)
        self.assertEqual(self.balance("A", "destination"), 2**63 - 1)
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM transfers").fetchone()[0], 0)

    def test_snapshot_backup_restores_data_schema_and_constraints(self):
        illustrative_transfer(self.db, "A", "op-before-backup", "source", "destination", 10)
        restored = connection()
        self.addCleanup(restored.close)
        self.db.backup(restored)
        # Later source changes must not change the completed snapshot.
        illustrative_transfer(self.db, "A", "op-after-backup", "source", "destination", 5)
        self.assertEqual(restored.execute("SELECT credit_units FROM accounts WHERE tenant_id = ? AND account_id = ?", ("A", "source")).fetchone()[0], 90)
        self.assertEqual(self.balance("A", "source"), 85)
        self.assertEqual(restored.execute("SELECT operation_id FROM transfers").fetchall(), [("op-before-backup",)])
        self.assertEqual(restored.execute("PRAGMA integrity_check").fetchone()[0], "ok")
        self.assertEqual(restored.execute("PRAGMA foreign_key_check").fetchall(), [])
        self.assertEqual(restored.execute("PRAGMA foreign_keys").fetchone()[0], 1)
        with self.assertRaises(sqlite3.IntegrityError):
            illustrative_transfer(restored, "A", "op-invalid-restored", "source", "foreign", 1)
        self.assertEqual(restored.execute("SELECT COUNT(*) FROM transfers").fetchone()[0], 1)


if __name__ == "__main__":
    if sqlite3.sqlite_version_info < (3, 37, 0):
        raise SystemExit("This illustrative fixture requires SQLite 3.37+ STRICT tables; no test pass is claimed.")
    print(f"Illustrative in-memory tests only; SQLite {sqlite3.sqlite_version}", flush=True)
    unittest.main(verbosity=2)
