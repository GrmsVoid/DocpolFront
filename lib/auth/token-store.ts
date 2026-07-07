// Access token en memoria (no en localStorage — menos superficie XSS). El refresh
// vive en cookie httpOnly del backend; al cargar la app se hace refresh silencioso.
let accessToken: string | null = null;

export function getAccessToken(): string | null {
  return accessToken;
}

export function setAccessToken(token: string | null): void {
  accessToken = token;
}
