import type { Env } from '../_lib/types';
import { json } from '../_lib/json';
import { checkRateLimit } from '../_lib/rate-limit';

interface SubscribeRequestBody {
  email?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function onRequestPost({
  request,
  env,
}: {
  request: Request;
  env: Env;
}): Promise<Response> {
  const { allowed } = await checkRateLimit(request, env.FEEDBACK, 'subscribe', 5);
  if (!allowed) {
    return json({ error: 'Too many attempts. Please try again later.' }, 429);
  }

  let email: unknown;
  try {
    const body = (await request.json()) as SubscribeRequestBody;
    email = body?.email;
  } catch {
    return json({ error: 'Invalid request body.' }, 400);
  }

  if (typeof email !== 'string') {
    return json({ error: 'Please enter a valid email address.' }, 400);
  }

  const normalized = email.trim().toLowerCase();
  if (!EMAIL_PATTERN.test(normalized)) {
    return json({ error: 'Please enter a valid email address.' }, 400);
  }

  try {
    await env.DB.prepare('INSERT INTO subscribers (email) VALUES (?)').bind(normalized).run();
  } catch (err) {
    const message = err instanceof Error ? err.message : '';
    if (!message.toUpperCase().includes('UNIQUE')) {
      return json({ error: 'Something went wrong. Please try again.' }, 500);
    }
    // Already subscribed — treat as success rather than leaking whether an email is on the list.
  }

  return json({ ok: true }, 200);
}
