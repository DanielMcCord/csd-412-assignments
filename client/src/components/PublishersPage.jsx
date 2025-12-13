import React, { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || '';
const API_URL = `${API_BASE}/api/publishers`;

export default function PublishersPage() {
  const [publishers, setPublishers] = useState([]);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const loadPublishers = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setPublishers(data);
  };

  useEffect(() => {
    loadPublishers();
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
      await loadPublishers();
      setName('');
    } catch (err) {
      setError('Network error');
    }
  };

  return (
    <section>
      <h2>Publishers</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <button type="submit">Add Publisher</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <ul>
        {publishers.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </section>
  );
}
