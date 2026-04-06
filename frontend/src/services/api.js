const API = process.env.REACT_APP_API_URL || '';

async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json', ...headers(options) },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

function headers(options = {}) {
  const h = { ...options.headers };
  const token = localStorage.getItem('token');
  if (token) h['Authorization'] = `Bearer ${token}`;
  return h;
}

export const api = {
  login: (body) => request('/api/auth/login', { method: 'POST', body }),
  register: (body) => request('/api/users', { method: 'POST', body }),
  getMarket: (table) => request(`/api/market/${table}`),
  getMarketLatest: (table) => request(`/api/market/${table}/latest`),
  getDashboard: () => request('/api/dashboard'),
};
