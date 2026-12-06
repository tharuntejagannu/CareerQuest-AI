import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSession } from './SessionProvider.jsx';
import AuthForm from './AuthForm.jsx';

export default function SignupPage() {
  const { signUp } = useSession();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSignup(email, password) {
    setError('');
    setBusy(true);
    try {
      await signUp(email, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message || 'Sign up failed.');
      setBusy(false);
    }
  }

  return (
    <AuthForm
      title="Create your account"
      buttonText="Sign up"
      buttonTestId="signup-button"
      onSubmit={handleSignup}
      error={error}
      busy={busy}
      footer={<>Already have an account? <Link to="/login" data-testid="go-to-login">Log in</Link></>}
    />
  );
}
