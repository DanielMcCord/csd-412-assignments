import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import { describe, test, expect, vi } from 'vitest';
import AuthorsPage from '../components/AuthorsPage';

const mockFetch = (responses) => {
  global.fetch = vi.fn()
    .mockResolvedValueOnce({ ok: true, json: async () => responses.list })
    .mockResolvedValueOnce({ ok: true, status: 201, json: async () => responses.create })
    .mockResolvedValueOnce({ ok: true, json: async () => responses.afterCreate });
};

describe('AuthorsPage', () => {
  test('lists authors and creates a new one via form', async () => {
    mockFetch({
      list: [],
      create: { id: 1, name: 'Frank Herbert' },
      afterCreate: [{ id: 1, name: 'Frank Herbert' }]
    });

    render(<AuthorsPage />);

    await waitFor(() => {
      expect(screen.getByText(/Authors/i)).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: 'Frank Herbert' } });
    fireEvent.click(screen.getByRole('button', { name: /Add Author/i }));

    await waitFor(() => {
      expect(screen.getByText(/Frank Herbert/i)).toBeInTheDocument();
    });

    expect(global.fetch).toHaveBeenCalledWith(expect.stringMatching(/\/api\/authors$/));
    expect(global.fetch).toHaveBeenCalledWith(expect.stringMatching(/\/api\/authors$/), expect.objectContaining({ method: 'POST' }));
  });
});
