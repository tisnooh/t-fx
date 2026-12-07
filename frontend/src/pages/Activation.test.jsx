import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

jest.mock('@/lib/analytics', () => ({ trackEvent: jest.fn() }));
jest.mock('@/components/tfx/Logo', () => () => null);
process.env.REACT_APP_SUPABASE_URL = 'https://test.supabase.co';
const Activation = require('./Activation').default;

let container, root;
beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  global.fetch = jest.fn();
  AbortSignal.timeout = jest.fn(() => new AbortController().signal);
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<Activation />));
});
afterEach(() => { act(() => root.unmount()); container.remove(); jest.restoreAllMocks(); });

async function submit() {
  const fields = container.querySelectorAll('input');
  ['example', 'client@example.com'].forEach((value, index) => {
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(fields[index], value);
      fields[index].dispatchEvent(new Event('input', { bubbles: true }));
    });
  });
  await act(async () => container.querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
}

test('only confirms delivery when the server confirms the notification', async () => {
  fetch.mockResolvedValue({ ok: true, json: async () => ({ telegram_sent: true }) });
  await submit();
  expect(container.textContent).toContain('Ta demande a été transmise');
  expect(container.textContent).toContain('après vérification du paiement');
});

test('a successful HTTP response without notification delivery remains an error', async () => {
  fetch.mockResolvedValue({ ok: true, json: async () => ({ telegram_sent: false }) });
  await submit();
  expect(container.textContent).not.toContain('Ta demande a été transmise');
  expect(container.querySelector('[role="alert"]')).not.toBeNull();
  expect(container.textContent).toContain('Contacter le support');
});

test('network failure keeps the form and offers explicit support', async () => {
  fetch.mockRejectedValue(new Error('offline'));
  await submit();
  expect(container.querySelector('form')).not.toBeNull();
  expect(container.textContent).toContain('Envoi impossible');
  expect(container.querySelector('button[type="submit"]').disabled).toBe(false);
});
