import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

jest.mock('@/pages/Landing', () => () => null);
jest.mock('@/components/tfx/Logo', () => () => null);
const { TextEncoder, TextDecoder } = require('util');
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
const App = require('./App').default;

let container, root;
beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(() => { act(() => root.unmount()); container.remove(); });

test.each([
  ['/subscription', 'Gérer mon abonnement t_fx Pro'],
  ['/guide', 'Guide de démarrage'],
  ['/activation', 'Active ton accès t_fx Pro'],
  ['/page-inconnue', 'Page introuvable'],
])('serves the client route %s with the installed router', (path, title) => {
  window.history.replaceState({}, '', path);
  act(() => root.render(<App />));
  expect(container.querySelector('h1').textContent).toBe(title);
});
