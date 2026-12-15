import type { APIRoute } from 'astro';
import { handleForm } from '../../lib/notify';
export const prerender = false;
export const POST: APIRoute = ({ request, clientAddress }) =>
  handleForm(request, clientAddress, {
    required: ['message', 'contact_name', 'email'],
    limits: { topic: 40, about: 200, message: 4000, contact_name: 120, email: 200 },
    subject: (d) => `Contact (${d.topic || 'general'}): ${d.about || d.contact_name}`,
    color: 0xffd23f,
  });
