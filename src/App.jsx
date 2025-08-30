import { BrowserRouter as Router, Routes, Route,  Navigate } from 'react-router-dom';
import Feed from './Feed.jsx';
import CreatePost from './CreatePost.jsx';
import Login from './Login.jsx';
import Navbar from './Navigate.jsx';

function App() {
  const { user } = useSession();
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={user ? <Feed /> : <Navigate to="/login" />} />
        <Route path="/create" element={user ? <CreatePost /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;