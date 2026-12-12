const BASE = import.meta.env.VITE_API_URL || '';

async function request(path, { method = 'GET', body, auth, isForm } = {}) {
  const headers = {};
  if (!isForm && body) headers['Content-Type'] = 'application/json';
  if (auth) {
    const t = localStorage.getItem('aa_token');
    if (t) headers.Authorization = `Bearer ${t}`;
  }
  const res = await fetch(`${BASE}/api${path}`, {
    method, headers, body: isForm ? body : body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && auth) {
    localStorage.removeItem('aa_token');
    if (!location.pathname.startsWith('/admin/login')) location.href = '/admin/login';
  }
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

export const api = {
  get: (p, o) => request(p, o),
  post: (p, body, o) => request(p, { ...o, method: 'POST', body }),
  put: (p, body, o) => request(p, { ...o, method: 'PUT', body }),
  patch: (p, body, o) => request(p, { ...o, method: 'PATCH', body }),
  del: (p, o) => request(p, { ...o, method: 'DELETE' }),
};
export const pdfUrl = (slug, download) => `${BASE}/api/materials/${slug}/pdf${download ? '?download=1' : ''}`;
