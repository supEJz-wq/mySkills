-- Illustrative SQLite 3.37+ fixture, never a production migration.
-- Integer credit units are synthetic; no application authorization/RLS is supplied.
-- The caller also enables/verifies foreign keys on every new connection.
PRAGMA foreign_keys = ON;

CREATE TABLE tenants (
    tenant_id TEXT NOT NULL PRIMARY KEY,
    label TEXT NOT NULL CHECK (length(trim(label)) > 0)
) STRICT;

CREATE TABLE accounts (
    tenant_id TEXT NOT NULL,
    account_id TEXT NOT NULL,
    label TEXT NOT NULL CHECK (length(trim(label)) > 0),
    credit_units INTEGER NOT NULL CHECK (credit_units >= 0),
    PRIMARY KEY (tenant_id, account_id),
    FOREIGN KEY (tenant_id) REFERENCES tenants (tenant_id) ON DELETE RESTRICT
) STRICT;

CREATE TABLE transfers (
    tenant_id TEXT NOT NULL,
    operation_id TEXT NOT NULL,
    source_id TEXT NOT NULL,
    destination_id TEXT NOT NULL,
    units INTEGER NOT NULL CHECK (units > 0),
    PRIMARY KEY (tenant_id, operation_id),
    CHECK (source_id <> destination_id),
    FOREIGN KEY (tenant_id, source_id)
        REFERENCES accounts (tenant_id, account_id) ON DELETE RESTRICT,
    FOREIGN KEY (tenant_id, destination_id)
        REFERENCES accounts (tenant_id, account_id) ON DELETE RESTRICT
) STRICT;

-- A real outgoing-history access pattern motivates this example index.
CREATE INDEX transfers_source_lookup
    ON transfers (tenant_id, source_id, operation_id);
