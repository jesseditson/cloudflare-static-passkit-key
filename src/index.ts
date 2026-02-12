import { createPass } from './pass';
import { ICON_B64 } from './icon';

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);
		const staticId = url.searchParams.get('id');
		const name = url.searchParams.get('name') || 'passkey';
		if (staticId) {
			const pass = createPass(staticId, env, ICON_B64);

			return new Response(pass.getAsBuffer(), {
				status: 200,
				headers: {
					'Content-Type': 'application/vnd.apple.pkpass',
					'Content-Disposition': `attachment; filename="${name}.pkpass"`,
				},
			});
		}

		return new Response('Not found', { status: 404 });
	},
} satisfies ExportedHandler<Env>;
