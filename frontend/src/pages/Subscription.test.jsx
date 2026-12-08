import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import Subscription from './Subscription';
import { siteConfig } from '@/lib/siteConfig';

jest.mock('@/components/tfx/Logo', () => () => null);
jest.mock('@/lib/siteConfig', () => ({ siteConfig: { customerPortalUrl: '', contactUrl: 'mailto:support@example.com' } }));

let container, root;
beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  siteConfig.customerPortalUrl = '';
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(() => { act(() => root.unmount()); container.remove(); });

test('unconfigured management never presents a fake portal or cancellation confirmation', () => {
  act(() => root.render(<Subscription />));
  expect(container.querySelector('[role="status"]').textContent).toContain('n’est pas encore connectée');
  expect(container.querySelector('.btn')).toBeNull();
  expect(container.querySelector('a[href="mailto:support@example.com"]')).not.toBeNull();
  expect(container.textContent).toContain('ne constitue pas une confirmation de résiliation');
});

test('configured management links directly to Stripe and explains email authentication', () => {
  siteConfig.customerPortalUrl = 'https://billing.stripe.com/p/login/test_example';
  act(() => root.render(<Subscription />));
  expect(container.querySelector('.btn').getAttribute('href')).toBe(siteConfig.customerPortalUrl);
  expect(container.querySelector('[role="status"]')).toBeNull();
  expect(container.textContent).toContain('vérification de votre adresse email proposée par Stripe');
  expect(container.querySelector('input')).toBeNull();
});
