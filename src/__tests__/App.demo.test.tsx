import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

vi.mock('../lib/supabase', () => ({
  supabase: {
    auth: {
      signInWithPassword: vi.fn(),
      signUp: vi.fn(),
      signOut: vi.fn(),
    },
    from: vi.fn(),
  },
}));

import App from '../App';

describe('Glam Stock demo mode smoke test', () => {
  it('renders landing page, enters demo mode, and signs in with demo account', async () => {
    render(<App />);

    expect(screen.getAllByText('Glam Stock').length).toBeGreaterThan(0);
    const demoButton = screen.getByRole('button', { name: /ver demo/i });
    fireEvent.click(demoButton);

    expect(await screen.findByText(/modo demo activo/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /cuentas de demostración/i })).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText('tu@email.com'), {
      target: { value: 'admin@glamstock.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('••••••••'), {
      target: { value: 'admin123' },
    });
    fireEvent.click(screen.getByRole('button', { name: /iniciar sesión/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /glam stock central/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /inventario/i })).toBeInTheDocument();
    });
  });
});
