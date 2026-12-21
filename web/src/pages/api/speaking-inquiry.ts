import type { APIRoute } from 'astro';
import { notifyTeam } from '../../lib/notify';

// Speaking inquiries from /speak. Emails the team straight away
// (notifyTeam never throws), then sends the organizer back to the page.
export const prerender = false;

const field = (form: FormData, key: string) => String(form.get(key) ?? '').trim().slice(0, 2000);

export const POST: APIRoute = async ({ request, redirect }) => {
  const form = await request.formData();

  // Hidden honeypot: people never fill it, bots often do.
  if (field(form, 'website')) return redirect('/speak?sent=1#book');

  const name = field(form, 'name');
  const email = field(form, 'email');
  const orgEvent = field(form, 'orgEvent');
  const eventDate = field(form, 'eventDate');

  if (!name || !email || !orgEvent || !eventDate) {
    return redirect('/speak?error=missing-fields#book');
  }

  await notifyTeam(`Speaking inquiry: ${orgEvent}`, [
    ['Name', name],
    ['Email', email],
    ['Organization and event', orgEvent],
    ['Event date', eventDate],
    ['Location or virtual', field(form, 'location')],
    ['Audience and approximate size', field(form, 'audience')],
    ['Session format and length', field(form, 'format')],
    ['Budget range', field(form, 'budget')],
    ['Anything else', field(form, 'notes')],
  ]);

  return redirect('/speak?sent=1#book');
};
