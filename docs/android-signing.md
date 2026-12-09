# Permanent Kiro signing
Create and protect a single JKS signing key locally. Example (interactive password prompt):
```sh
keytool -genkeypair -keystore kiro-signing.jks -alias kiro -keyalg RSA -keysize 4096 -validity 10000
```
Back up the keystore and passwords in two safe places. Add KEYSTORE_BASE64, KEYSTORE_PASSWORD, KEY_ALIAS and KEY_PASSWORD as repository Actions secrets; never put them in source, logs or chat. For local builds use ignored android/keystore.properties (storeFile, storePassword, keyAlias, keyPassword). Do not replace the signing key for future versions. Existing temporary-key debug APKs must be uninstalled before installing the permanent-key build (export personal data first).
