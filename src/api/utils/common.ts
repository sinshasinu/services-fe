export function normalizeToken(rawToken: string | null) {
  if (!rawToken) {
    return "";
  }

  return rawToken.startsWith("Token ") ? rawToken : `Token ${rawToken}`;
}
