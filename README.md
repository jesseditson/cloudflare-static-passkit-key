# Cloudflare Static Passkit Key Generator

This is a simple app that will create arbitrary keys that can be imported into apple wallet and used as fixed RFID keys (for things like the Gnellkoor Jo-ECL cabinet locks).

## Prerequisites

You will need an apple developer account to sign the keys.

## Certificate Setup

Log in to Apple Developer and [create a new certificate](https://developer.apple.com/account/resources/certificates/add)

- Select "Pass Type ID Certificate"
- Open Keychain Access on a mac and generate a CSR (Keychain Access -> Certificate Assistant -> Request a Certificate from a certificate authority...)
	- Change the name to something related to your pass. You will need to differentiate it.
- Upload the generated CSR to apple
- Download the file and save it as `pass.cer` in `certs`
- Back in Keychain Access, click "Keys" and find the one you just generated. Export the **private** key as `signerKey.p12` in `certs`
- Run `./gen-certs.sh`. It should succeed, and you should now have a few additional certificates in certs, and you should have a `.dev.vars` file with the right certs.

## Deploying

Before you deploy the first time, you'll need to follow the certificate setup steps. You can then run `./write-secrets.sh` to overwrite the current worker secrets with the ones generated from your certificates in `certs`.

You'll then need to also update wrangler.toml `TEAM_ID` and `PASS_TYPE_ID` vars so they match the keys you've just generated from.
- `TEAM_ID` is your apple developer team ID, available under your name.
- `PASS_TYPE_ID` is the identifier of the Wallet Pass you used to create the Pass Type ID above.

To deploy the app, run `npx wrangler deploy`.
