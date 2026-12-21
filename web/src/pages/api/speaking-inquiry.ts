import type { APIRoute } from 'astro';
import { notifyTeam } from '../../lib/notify';

// Speaking inquiries from /speaking. Emails the team straight away
// (notifyTeam never throws), then sends the planner back to the page.
export const prerender = false;

const field = (form: FormData, key: string) => String(form.get(key) ?? '').trim().slice(0, 2000);

export const POST: APIRoute = async ({ request, redirect }) => {
  const form = await request.formData();

  // Hidden honeypot: people never fill it, bots often do.
  if (field(form, 'website')) return redirect('/speaking?sent=1#book');

  const name = field(form, 'name');
  const email = field(form, 'email');
  const organization = field(form, 'organization');
  const eventDate = field(form, 'eventDate');

  if (!name || !email || !organization || !eventDate) {
    return redirect('/speaking?error=missing-fields#book');
  }

  await notifyTeam(`Speaking inquiry: ${organization}`, [
    ['Name', name],
    ['Email', email],
    ['Organization', organization],
    ['Event date', eventDate],
    ['Location', field(form, 'location')],
    ['Audience size', field(form, 'audienceSize')],
    ['Who is in the audience', field(form, 'audience')],
    ['Talk of interest', field(form, 'talk')],
    ['Budget', field(form, 'budget')],
    ['Notes', field(form, 'notes')],
  ]);

  return redirect('/speaking?sent=1#book');
};
