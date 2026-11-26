# Primary Security Sources

Supporting source index for this package. Consult the current relevant primary source and installed framework/database/provider documentation when applying version-sensitive details. The user's actual contracts and organizational policy determine applicability.

| Topic | Primary source | Use |
| --- | --- | --- |
| Security verification requirements | [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) | Select relevant requirements; record version and actual requirement ID rather than claiming whole-standard conformance |
| API abuse categories | [OWASP API Security Top 10, 2023](https://owasp.org/API-Security/editions/2023/en/0x11-t10/) | Check object/property/function access, resource consumption, business flows and external trust |
| Server authorization | [OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) | Access decisions and negative cases |
| Authentication | [OWASP Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) | Identity/recovery assurance and current implementation guidance |
| Sessions | [OWASP Session Management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) | Session lifecycle, credential transport/scope and fixation/revocation review |
| Query injection | [OWASP SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) | Parameterized values and safe structural query choices |
| Files | [OWASP File Upload](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) | Content/storage/processing defense layers |
| Outbound URLs | [OWASP SSRF Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) | Destination/redirect/DNS and network boundary review |
| Secrets | [OWASP Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) | Secret lifecycle, least privilege and exposure response |
| API transport/response controls | [OWASP REST Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) | Protocol, methods, errors and bounded input controls |

ASVS 5.0.0 was the stable version identified when this package was created on 25 October 2026. Recheck the source before stating a current version or referencing numbered requirements; those identifiers can change between versions. This index is not a compliance claim or a substitute for actual implementation review and executed evidence.
