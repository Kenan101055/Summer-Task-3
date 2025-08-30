
import { useState } from 'react';
// Use the Login component in your main App component or wherever you want to show the login form.
// Example:
// import Login from './Login';
// function App() {
//   return <Login />;
// }
function Login() {
  const { login } = useSession();
  const [name, setName] = useState('');
  const handleLogin = e => {
    e.preventDefault();
    login({ name, id: Math.floor(Math.random() * 1000) });
  };
  return (
    <form onSubmit={handleLogin} style={{ maxWidth: 300, margin: '64px auto', background: '#fff', padding: 24, borderRadius: 8 }}>
      <h2>Login</h2>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Username"
        style={{ width: '100%', marginBottom: 12, borderRadius: 8, padding: 8 }}
      />
      <button
        type="submit"
        disabled={!name}
        style={{
          background: '#1976d2',
          color: '#fff',
          border: 'none',
          borderRadius: 8,
          padding: '8px 16px',
          cursor: 'pointer',
          width: '100%',
        }}
      >
        Login
      </button>
    </form>
  );
}