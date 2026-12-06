import { useState } from 'react';

export default function AddApplicationForm({ onSave, onCancel }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const company = form.get('company').trim();
    const role = form.get('role').trim();
    if (!company || !role) {
      setError('Company and role are required.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await onSave({ company, role, job_link: form.get('job_link').trim() || null });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" required maxLength={200} />
      </div>
      <div className="field">
        <label htmlFor="role">Role</label>
        <input id="role" name="role" required maxLength={200} />
      </div>
      <div className="field wide">
        <label htmlFor="job_link">Job link</label>
        <input id="job_link" name="job_link" maxLength={500} placeholder="https://..." />
      </div>
      <button type="submit" className="primary" disabled={busy} data-testid="save-application">Save</button>
      <button type="button" onClick={onCancel}>Cancel</button>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}
