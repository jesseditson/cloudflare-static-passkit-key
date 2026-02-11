#!/bin/bash

echo "$(base64 -i certs/wwdr.pem)" | npx wrangler secret put WWDR_PEM --env ""
echo "$(base64 -i certs/signerCert.pem)" | npx wrangler secret put SIGNER_CERT_PEM --env ""
echo "$(base64 -i certs/signerKey.pem)" | npx wrangler secret put SIGNER_KEY_PEM --env ""
