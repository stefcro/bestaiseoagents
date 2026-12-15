import type { APIRoute } from 'astro';
import { handleForm } from '../../lib/notify';
export const prerender = false;
export const POST: APIRoute = ({ request, clientAddress }) =>
  handleForm(request, clientAddress, {
    required: ['name', 'website', 'evidence', 'contact_name', 'email'],
    limits: { name: 120, website: 300, task: 60, mode: 60, pricing: 300, controls: 1500, evidence: 3000, contact_name: 120, email: 200, role: 120 },
    subject: (d) => `New agent submission: ${d.name}`,
    color: 0x0a6b55,
  });
