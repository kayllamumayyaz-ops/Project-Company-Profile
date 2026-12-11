const TOKEN_KEY = 'parador_admin_token';

let memoryToken: string | null = null;
let unauthorizedHandler: (() => void) | null = null;

export function registerUnauthorizedHandler(handler: () => void) {
  unauthorizedHandler = handler;
}

export function getAdminToken(): string | null {
  if (memoryToken) return memoryToken;
  try {
    const stored =
      window.sessionStorage.getItem(TOKEN_KEY) ||
      window.localStorage.getItem(TOKEN_KEY);
    if (stored) {
      memoryToken = stored;
      return stored;
    }
  } catch {
    // Storage disabled in restricted iframe context; use memory fallback
  }
  return null;
}

export function setAdminToken(token: string) {
  memoryToken = token;
  try {
    window.sessionStorage.setItem(TOKEN_KEY, token);
    window.localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // Ignore storage quota/sandbox errors
  }
}

export function clearAdminToken() {
  memoryToken = null;
  try {
    window.sessionStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Ignore
  }
}

export async function adminFetch(
  input: string,
  init: RequestInit = {}
): Promise<Response> {
  const headers = new Headers(init.headers || {});
  const token = getAdminToken();
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(input, {
    ...init,
    headers,
    credentials: 'same-origin',
  });

  if (res.status === 401 && input.startsWith('/api/admin/')) {
    clearAdminToken();
    unauthorizedHandler?.();
  }

  return res;
}
