import { PKPass } from 'passkit-generator';

import modelPassJson from './pass.json';

export type RequiredEnv = {
	WWDR_PEM: string;
	SIGNER_CERT_PEM: string;
	SIGNER_KEY_PEM: string;
	TEAM_ID: string;
	PASS_TYPE_ID: string;
};

export function createPass(staticId: string, env: RequiredEnv, ICON_B64: string): PKPass {
	const pass = new PKPass(
		{
			'pass.json': Buffer.from(
				JSON.stringify({
					...modelPassJson,
					passTypeIdentifier: env.PASS_TYPE_ID,
					teamIdentifier: env.TEAM_ID,
					serialNumber: staticId,
					generic: {
						...modelPassJson.generic,
						primaryFields: [
							{
								...modelPassJson.generic.primaryFields[0],
								value: staticId,
							},
						],
					},
					barcode: {
						...modelPassJson.barcode,
						message: staticId,
					},
				}),
				'utf8',
			),
			'icon.png': Buffer.from(ICON_B64, 'base64'),
			// add other images here similarly
		},
		{
			wwdr: Buffer.from(env.WWDR_PEM, 'base64'),
			signerCert: Buffer.from(env.SIGNER_CERT_PEM, 'base64'),
			signerKey: Buffer.from(env.SIGNER_KEY_PEM, 'base64'),
		},
	);

	return pass;
}
