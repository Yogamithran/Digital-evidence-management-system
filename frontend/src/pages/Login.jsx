import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Fingerprint, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';

export default function Login({ onSignIn }) {
  const [email, setEmail] = useState('mithran@sentinel.local');
  const [password, setPassword] = useState('sentinel-demo');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const submit = (event) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) { setError('Enter an email and password to continue.'); return; }
    onSignIn(email.trim());
    navigate(location.state?.from || '/', { replace: true });
  };
  return (
    <div className="login-page"><div className="login-brand"><div className="brand-mark"><Fingerprint size={23} /></div><div><strong>sentinel</strong><span>Digital Evidence Platform</span></div></div><div className="login-main"><div className="login-card"><div className="login-icon"><ShieldCheck size={23} /></div><div className="eyebrow">SECURE PORTAL</div><h1>Welcome back</h1><p className="login-subtitle">Sign in to your secure investigation workspace.</p><form onSubmit={submit}><label htmlFor="email">Work email</label><div className="input-wrap"><Mail size={17} /><input id="email" type="email" autoComplete="username" placeholder="you@organization.com" value={email} onChange={(event) => setEmail(event.target.value)} required /></div><div className="form-label-row"><label htmlFor="password">Password</label><button type="button" className="text-button">Forgot password?</button></div><div className="input-wrap"><LockKeyhole size={17} /><input id="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required /><button type="button" className="field-action" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>{error && <div className="form-error">{error}</div>}<button className="button button-primary login-submit" type="submit">Sign in <ArrowRight size={17} /></button></form><div className="login-security"><LockKeyhole size={14} /><span>Your session is protected with end-to-end encryption.</span></div><div className="demo-note">Demo environment · Any email and password will sign you in.</div></div></div><footer className="login-footer"><span>© 2025 Sentinel DEMS</span><span><i className="online-dot" /> Secure connection</span></footer></div>
  );
}
