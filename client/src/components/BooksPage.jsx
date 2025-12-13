import React, { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || '';
const API_URL = `${API_BASE}/api/books`;

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [authorId, setAuthorId] = useState('');
  const [publisherId, setPublisherId] = useState('');
  const [error, setError] = useState('');

  const loadBooks = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setBooks(data);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, authorId: Number(authorId), publisherId: Number(publisherId) })
      });
      if (!res.ok) {
        const err = await res.json();
        setError(err.error || 'Failed to create');
        return;
      }
      await loadBooks();
      setTitle('');
      setAuthorId('');
      setPublisherId('');
    } catch (err) {
      setError('Network error');
    }
  };

  return (
    <section>
      <h2>Books</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label htmlFor="authorId">Author ID</label>
          <input id="authorId" value={authorId} onChange={(e) => setAuthorId(e.target.value)} />
        </div>
        <div>
          <label htmlFor="publisherId">Publisher ID</label>
          <input id="publisherId" value={publisherId} onChange={(e) => setPublisherId(e.target.value)} />
        </div>
        <button type="submit">Add Book</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <ul>
        {books.map((b) => (
          <li key={b.id}>{b.title} (A:{b.authorId}, P:{b.publisherId})</li>
        ))}
      </ul>
    </section>
  );
}
