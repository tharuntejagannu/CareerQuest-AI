import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi } from '../api/client.js';
import { useSession } from '../auth/SessionProvider.jsx';
import { STAGES } from '../components/stages.js';
import Column from '../components/Column.jsx';
import AddApplicationForm from '../components/AddApplicationForm.jsx';

export default function BoardPage() {
  const api = useApi();
  const { user, signOut } = useSession();
  const navigate = useNavigate();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    api.listApplications()
      .then(setApps)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
    // Load once per mount; the token is read at call time.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSave(fields) {
    const created = await api.createApplication(fields);
    setApps((prev) => [created, ...prev]); // newest first, so it tops Applied
    setShowForm(false);
  }

  async function handleMove(id, stage) {
    setError('');
    try {
      const updated = await api.updateStage(id, stage);
      setApps((prev) => prev.map((a) => (a.id === id ? updated : a)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleLogout() {
    await signOut();
    navigate('/login', { replace: true });
  }

  return (
    <div className="board-page">
      <header className="topbar">
        <div className="brand">CareerQuest</div>
        <div className="topbar-right">
          <span className="muted">{user && user.email}</span>
          <button onClick={handleLogout} data-testid="logout-button">Log out</button>
        </div>
      </header>

      <div className="board-header">
        <h1>Your quest board</h1>
        <button className="primary" onClick={() => setShowForm(true)} data-testid="add-application-button">
          Add application
        </button>
      </div>

      {showForm && <AddApplicationForm onSave={handleSave} onCancel={() => setShowForm(false)} />}
      {error && <p className="error" role="alert">{error}</p>}
      {loading && <p className="loading">Loading your board...</p>}
      {!loading && apps.length === 0 && (
        <p className="empty">No applications yet. Click Add application to track your first one.</p>
      )}

      <div className="board">
        {STAGES.map((stage) => (
          <Column
            key={stage.slug}
            stage={stage}
            apps={apps.filter((a) => a.stage === stage.slug)}
            onMove={handleMove}
          />
        ))}
      </div>
    </div>
  );
}
