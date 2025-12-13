import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import { describe, test, expect, vi } from 'vitest';
import BooksPage from '../components/BooksPage';

const mockFetch = (responses) => {
  global.fetch = vi.fn()
    // First call: list
    .mockResolvedValueOnce({ ok: true, json: async () => responses.list })
    // Second call: create
    .mockResolvedValueOnce({ ok: true, status: 201, json: async () => responses.create })
    // Third call: list again after create
    .mockResolvedValueOnce({ ok: true, json: async () => responses.afterCreate });
};

describe('BooksPage', () => {
  test('lists books and creates a new one via form', async () => {
    mockFetch({
      list: [],
      create: { id: 1, title: 'Dune', authorId: 1, publisherId: 1 },
      afterCreate: [{ id: 1, title: 'Dune', authorId: 1, publisherId: 1 }]
    });

    render(<BooksPage />);

    // Initially fetch and render empty list
    await waitFor(() => {
      expect(screen.getByText(/Books/i)).toBeInTheDocument();
    });

    // Fill form
    fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: 'Dune' } });
    fireEvent.change(screen.getByLabelText(/Author ID/i), { target: { value: '1' } });
    fireEvent.change(screen.getByLabelText(/Publisher ID/i), { target: { value: '1' } });

    fireEvent.click(screen.getByRole('button', { name: /Add Book/i }));

    // After submit, list should show the new book
    await waitFor(() => {
      expect(screen.getByText(/Dune/i)).toBeInTheDocument();
    });

    // Ensure fetch was called with correct endpoints (relative or absolute)
    expect(global.fetch).toHaveBeenCalledWith(expect.stringMatching(/\/api\/books$/));
    expect(global.fetch).toHaveBeenCalledWith(expect.stringMatching(/\/api\/books$/), expect.objectContaining({
      method: 'POST',
      headers: expect.objectContaining({ 'Content-Type': 'application/json' }),
    }));
  });
});
