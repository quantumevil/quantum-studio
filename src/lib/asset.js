const baseUrl = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function asset(path) {
  return `${baseUrl}${String(path).replace(/^\/+/, '')}`;
}
