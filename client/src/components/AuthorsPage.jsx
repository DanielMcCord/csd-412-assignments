import React, { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || '';
const API_URL = `${API_BASE}/api/authors`;

export default function AuthorsPage() {
  const [authors, setAuthors] = useState([]);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const loadAuthors = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setAuthors(data);
  };

  useEffect(() => {
    loadAuthors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
      });
      if (!res.ok) {
        const err = await res.json();
        setError(err.error || 'Failed to create');
        return;
      }
      await loadAuthors();
      setName('');
    } catch (err) {
      setError('Network error');
    }
  };

  return (
    <section>
      <h2>Authors</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <button type="submit">Add Author</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <ul>
        {authors.map((a) => (
          <li key={a.id}>{a.name}</li>
        ))}
      </ul>
    </section>
  );
}
