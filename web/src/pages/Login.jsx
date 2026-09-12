import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import './login.css';

function Login() {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [username, setUsername] = useState('');
  const [registerMode, setRegisterMode] = useState(false);
  const [registerSuccess, setRegisterSuccess] = useState('');

  useEffect(() => {
    // URL'de register=true varsa kayıt modunu aç
    if (searchParams.get('register') === 'true') {
      setRegisterMode(true);
    }
  }, [searchParams]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('token', data.token);
        window.location.href = '/dashboard';
      } else {
        setError(data.error || 'Giriş başarısız');
      }
    } catch (err) {
      setError('Sunucu hatası');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setRegisterSuccess('');
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      });
      const data = await res.json();
      if (res.ok) {
        setRegisterSuccess('Kayıt başarılı! Giriş yapabilirsiniz.');
        setRegisterMode(false);
        setUsername(''); setEmail(''); setPassword('');
      } else {
        setError(data.error || 'Kayıt başarısız');
      }
    } catch (err) {
      setError('Sunucu hatası');
    }
  };

  return (
    <div className="login-bg">
      <div className="login-container">
        {!registerMode ? (
          <>
            <h2>Giriş Yap</h2>
            <form onSubmit={handleLogin}>
              <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
              <input type="password" placeholder="Şifre" value={password} onChange={e => setPassword(e.target.value)} required />
              <button type="submit">Giriş Yap</button>
            </form>
            <button onClick={() => { setRegisterMode(true); setError(''); setRegisterSuccess(''); }}>Kayıt Ol</button>
            {error && <div className="error">{error}</div>}
            {registerSuccess && <div className="success">{registerSuccess}</div>}
          </>
        ) : (
          <>
            <h2>Kayıt Ol</h2>
            <form onSubmit={handleRegister}>
              <input type="text" placeholder="Kullanıcı Adı" value={username} onChange={e => setUsername(e.target.value)} required />
              <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
              <input type="password" placeholder="Şifre" value={password} onChange={e => setPassword(e.target.value)} required />
              <button type="submit">Kayıt Ol</button>
            </form>
            <button onClick={() => { setRegisterMode(false); setError(''); setRegisterSuccess(''); }}>Geri Dön</button>
            {error && <div className="error">{error}</div>}
          </>
        )}
      </div>
    </div>
  );
}

export default Login;
