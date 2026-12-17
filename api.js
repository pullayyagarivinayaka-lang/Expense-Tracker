async function request(url, options) {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.details ? data.details.join(', ') : data.error || 'Request failed');
  return data;
}
export const api = {
  list: (category) => request(`/api/expenses${category ? `?category=${category}` : ''}`),
  summary: () => request('/api/expenses/summary'),
  create: (body) => request('/api/expenses', { method: 'POST', body: JSON.stringify(body) }),
  update: (id, body) => request(`/api/expenses/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  remove: (id) => request(`/api/expenses/${id}`, { method: 'DELETE' }),
};
