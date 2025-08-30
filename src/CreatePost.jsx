import { useState } from 'react';


function CreatePost() {
  const { user } = useSession();
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState('');
  const [preview, setPreview] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleImage = e => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onload = ev => setPreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setCaption('');
      setImage('');
      setPreview('');
      setSubmitted(false);
      alert('Post created!');
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: '32px auto', background: '#fff', padding: 24, borderRadius: 8 }}>
      <h2>Create Post</h2>
      <input
        type="file"
        accept="image/*"
        onChange={handleImage}
        style={{ marginBottom: 12 }}
      />
      {preview && (
        <img src={preview} alt="preview" style={{ width: '100%', borderRadius: 8, marginBottom: 12, maxHeight: 250, objectFit: 'cover' }} />
      )}
      <textarea
        value={caption}
        onChange={e => setCaption(e.target.value)}
        placeholder="Write a caption..."
        rows={3}
        style={{ width: '100%', marginBottom: 12, borderRadius: 8, padding: 8 }}
      />
      <button
        type="submit"
        disabled={!caption || !image || submitted}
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
        {submitted ? 'Posting...' : 'Post'}
      </button>
    </form>
  );
}