import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import { describe, test, expect, vi } from 'vitest';
import PublishersPage from '../components/PublishersPage';

const mockFetch = (responses) => {
  global.fetch = vi.fn()
    .mockResolvedValueOnce({ ok: true, json: async () => responses.list })
    .mockResolvedValueOnce({ ok: true, status: 201, json: async () => responses.create })
    .mockResolvedValueOnce({ ok: true, json: async () => responses.afterCreate });
};

describe('PublishersPage', () => {
  test('lists publishers and creates a new one via form', async () => {
    mockFetch({
      list: [],
      create: { id: 1, name: 'Ace Books' },
      afterCreate: [{ id: 1, name: 'Ace Books' }]
    });

    render(<PublishersPage />);

    await waitFor(() => {
      expect(screen.getByText(/Publishers/i)).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: 'Ace Books' } });
    fireEvent.click(screen.getByRole('button', { name: /Add Publisher/i }));

    await waitFor(() => {
      expect(screen.getByText(/Ace Books/i)).toBeInTheDocument();
    });

    expect(global.fetch).toHaveBeenCalledWith(expect.stringMatching(/\/api\/publishers$/));
    expect(global.fetch).toHaveBeenCalledWith(expect.stringMatching(/\/api\/publishers$/), expect.objectContaining({ method: 'POST' }));
  });
});
