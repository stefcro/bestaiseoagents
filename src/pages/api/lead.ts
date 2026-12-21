import type { APIRoute } from 'astro';
import { handleForm } from '../../lib/notify';
export const prerender = false;
// Pre-footer CTA form (src/components/CtaForm.astro): email + optional need.
export const POST: APIRoute = ({ request, clientAddress }) =>
  handleForm(request, clientAddress, {
    required: ['email'],
    limits: { email: 200, need: 300 },
    subject: (d) => `New lead: ${d.email}${d.need ? ` (${d.need.slice(0, 60)})` : ''}`,
    color: 0x22c55e,
    consentNotice: true,
  });
