import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import { ContactPage, ThankYouPage } from './InfoPage';
import { Quiz } from './ProLanding';
import Guide from './Guide';

jest.mock('@/lib/analytics', () => ({ trackEvent: jest.fn() }));
jest.mock('@/components/tfx/MarketChart', () => () => null);
jest.mock('@/components/tfx/Logo', () => () => null);
let container, root;
beforeEach(() => { global.IS_REACT_ACT_ENVIRONMENT = true; container = document.createElement('div'); document.body.appendChild(container); root = createRoot(container); });
afterEach(() => { act(() => root.unmount()); container.remove(); });
function render(component) { act(() => root.render(component)); }
function click(element) { act(() => element.dispatchEvent(new MouseEvent('click', { bubbles: true }))); }

test('quiz delivers a guide without asking for email and can restart', () => {
  render(<Quiz />);
  for (let step = 0; step < 4; step++) click(container.querySelector('.quiz-options button'));
  expect(container.querySelector('input')).toBeNull();
  expect(container.querySelector('a').getAttribute('href')).toBe('/guide');
  click(container.querySelector('button'));
  expect(container.querySelectorAll('.quiz-options button').length).toBeGreaterThan(0);
});
test('contact rejects invalid data and only prepares an explicit email draft', () => {
  render(<ContactPage />);
  act(() => container.querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
  expect(container.querySelector('[role="alert"]')).not.toBeNull();
  const fields = container.querySelectorAll('input, textarea');
  ['Alice', 'alice@example.com', 'Question avec & et ?'].forEach((value, index) => act(() => { const prototype = index === 2 ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(prototype, 'value').set.call(fields[index], value); fields[index].dispatchEvent(new Event('input', { bubbles: true })); }));
  act(() => container.querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
  const link = container.querySelector('[role="status"] a');
  expect(link.getAttribute('href')).toContain('mailto:');
  expect(link.getAttribute('href')).toContain(encodeURIComponent('Question avec & et ?'));
  expect(container.textContent).toContain('Aucun message n’est envoyé');
});
test('return page offers activation without claiming payment confirmation', () => {
  render(<ThankYouPage />);
  expect(container.querySelector('a[href="/activation"]')).not.toBeNull();
  expect(container.textContent).toContain('ne confirme pas un paiement');
});
test('guide includes manual onboarding and no password sharing', () => {
  render(<Guide />);
  expect(container.textContent).toContain('Ne communiquez jamais vos mots de passe');
  expect(container.querySelector('a[href="/activation"]')).not.toBeNull();
});
