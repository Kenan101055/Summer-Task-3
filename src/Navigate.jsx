
import { Link } from 'react-router-dom';
function Navbar() {
  const { user, logout } = useSession();
  return (
    <nav style={{ display: 'flex', gap: 16, padding: 16, borderBottom: '1px solid #eee', alignItems: 'center' }}>
      <Link to="/">Feed</Link>
      <Link to="/create">Create Post</Link>
      <span style={{ marginLeft: 'auto' }}>
        {user ? (
          <>
            <b>{user.name}</b>
            <button onClick={logout} style={{ marginLeft: 8 }}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </span>
    </nav>
  );
}
