// Shared email + password form used by the login and signup pages.
export default function AuthForm({ title, buttonText, buttonTestId, onSubmit, error, busy, footer }) {
  function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    onSubmit(form.get('email'), form.get('password'));
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="brand">CareerQuest</div>
        <h1>{title}</h1>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required data-testid="email-input" />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required minLength={6} data-testid="password-input" />
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" className="primary" disabled={busy} data-testid={buttonTestId}>
          {buttonText}
        </button>
        <p className="muted">{footer}</p>
      </form>
    </main>
  );
}
