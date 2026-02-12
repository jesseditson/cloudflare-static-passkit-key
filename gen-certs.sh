#!/bin/bash

curl -o certs/wwdr.cer https://www.apple.com/certificateauthority/AppleWWDRCAG4.cer
openssl x509 -inform DER -in certs/wwdr.cer -out certs/wwdr.pem

openssl x509 -inform DER -in certs/pass.cer -out certs/signerCert.pem

openssl pkcs12 -in certs/signerKey.p12 -out certs/signerKey.pem -nodes -nocerts

rm .dev.vars
echo "WWDR_PEM=$(base64 -i certs/wwdr.pem)" >> .dev.vars
echo "SIGNER_CERT_PEM=$(base64 -i certs/signerCert.pem)" >> .dev.vars
echo "SIGNER_KEY_PEM=$(base64 -i certs/signerKey.pem)" >> .dev.vars

npx wrangler types
