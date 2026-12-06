import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSession } from './SessionProvider.jsx';
import AuthForm from './AuthForm.jsx';

export default function LoginPage() {
  const { signIn } = useSession();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleLogin(email, password) {
    setError('');
    setBusy(true);
    try {
      await signIn(email, password);
      navigate('/', { replace: true });
    } catch {
      setError('Invalid email or password');
      setBusy(false);
    }
  }

  return (
    <AuthForm
      title="Log in"
      buttonText="Log in"
      buttonTestId="login-button"
      onSubmit={handleLogin}
      error={error}
      busy={busy}
      footer={<>New here? <Link to="/signup" data-testid="go-to-signup">Sign up</Link></>}
    />
  );
}
