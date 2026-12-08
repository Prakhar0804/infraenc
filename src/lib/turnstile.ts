interface TurnstileVerifyResponse {
  success: boolean;
  'error-codes'?: string[];
}

const TEST_SECRET = '1x0000000000000000000000000000000AA';

export async function verifyTurnstileToken(
  token: string,
  remoteIp?: string
): Promise<{ success: boolean; error?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      return { success: false, error: 'Turnstile secret key is not configured.' };
    }
    return { success: true };
  }

  // Allow synthetic E2E bypass only in non-production when test secret is explicitly active
  if (
    process.env.NODE_ENV !== 'production' &&
    secret === TEST_SECRET &&
    token === 'XXXX.DUMMY.TOKEN.XXXX'
  ) {
    return { success: true };
  }

  const formData = new URLSearchParams();
  formData.append('secret', secret);
  formData.append('response', token);
  if (remoteIp) {
    formData.append('remoteip', remoteIp);
  }

  try {
    const res = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      }
    );

    if (!res.ok) {
      return { success: false, error: 'Verification service unreachable.' };
    }

    const data = (await res.json()) as TurnstileVerifyResponse;
    if (!data.success) {
      return {
        success: false,
        error: `Verification failed (${(data['error-codes'] ?? []).join(', ') || 'invalid token'})`,
      };
    }

    return { success: true };
  } catch {
    return { success: false, error: 'Verification request failed.' };
  }
}

