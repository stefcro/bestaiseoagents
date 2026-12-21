import type { APIRoute } from 'astro';
import { handleForm } from '../../lib/notify';
export const prerender = false;
// Pre-footer quick submission form (src/components/CtaForm.astro): product website + email.
export const POST: APIRoute = ({ request, clientAddress }) =>
  handleForm(request, clientAddress, {
    required: ['website', 'email'],
    limits: { website: 300, email: 200 },
    subject: (d) => `Quick submission: ${d.website}`,
    color: 0x4338ca,
    consentNotice: true,
  });
