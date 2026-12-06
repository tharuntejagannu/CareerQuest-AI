import { useNavigate } from 'react-router-dom';
import { useSession } from '../auth/SessionProvider.jsx';

// node-react backend. All endpoints live under /api (see docs/api-contract.md).
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

async function request(path, { token, method = 'GET', body, onUnauthorized }) {
  const res = await fetch(`${BASE_URL}/api${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) {
    await onUnauthorized();
    throw new Error(data.message || 'Sign in required.');
  }
  if (!res.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
}

// Returns the API functions bound to the current session token.
export function useApi() {
  const { accessToken, signOut } = useSession();
  const navigate = useNavigate();

  const opts = {
    token: accessToken,
    onUnauthorized: async () => {
      await signOut();
      navigate('/login', { replace: true });
    },
  };

  return {
    listApplications: () =>
      request('/applications', opts).then((d) => d.applications),
    createApplication: (fields) =>
      request('/applications', { ...opts, method: 'POST', body: fields }).then((d) => d.application),
    updateStage: (id, stage) =>
      request(`/applications/${id}`, { ...opts, method: 'PATCH', body: { stage } }).then((d) => d.application),
  };
}
