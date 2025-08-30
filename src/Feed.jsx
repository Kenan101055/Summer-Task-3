import { useState } from 'react';
import create from 'zustand';
const useSession = create(set => ({
  user: { name: 'kenan', id: 1 },
  logout: () => set({ user: null }),
  login: (user) => set({ user }),
}));
const mockPosts = [
  {
    id: 1,
    user: 'Kenan',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    caption: 'Beautiful lake!',
    likes: [1],
  },
  {
    id: 2,
    user: 'alex',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    caption: 'Mountains',
    likes: [],
  },
];
function Feed() {
  const { user } = useSession();
  const [posts, setPosts] = useState(mockPosts);

  const toggleLike = (postId) => {
    setPosts(posts =>
      posts.map(post =>
        post.id === postId
          ? {
              ...post,
              likes: post.likes.includes(user.id)
                ? post.likes.filter(id => id !== user.id)
                : [...post.likes, user.id],
            }
          : post
      )
    );
  };

  return (
    <div style={{ maxWidth: 500, margin: '32px auto' }}>
      {posts.map(post => (
        <div key={post.id} style={{ border: '1px solid #ddd', borderRadius: 8, marginBottom: 24, background: '#fff' }}>
          <div style={{ padding: 12, fontWeight: 'bold' }}>{post.user}</div>
          <img src={post.image} alt="" style={{ width: '100%', borderRadius: 8, maxHeight: 350, objectFit: 'cover' }} />
          <div style={{ padding: 12 }}>
            <button
              onClick={() => toggleLike(post.id)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: 22,
                color: post.likes.includes(user.id) ? 'red' : '#888',
                marginRight: 8,
              }}
              aria-label="Like"
            >
              ♥
            </button>
            <span>{post.likes.length} likes</span>
            <div style={{ marginTop: 8 }}>{post.caption}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
