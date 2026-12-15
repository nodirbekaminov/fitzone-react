import { act } from 'react-dom/test-utils';
import { createRoot, Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import MembershipCheckoutPage from './index';
import { useAuth } from '../../context/AuthContext';
import MembershipService from '../../services/MembershipService';
import { Membership } from '../../../lib/types/membership';

jest.mock('../../context/AuthContext', () => ({ useAuth: jest.fn() }));
const active: Membership = {
  planId: 'unlimited', planName: 'Unlimited', price: 49, currency: 'USD', status: 'ACTIVE',
  startedAt: '2026-12-15T10:00:00.000Z', expiresAt: '2027-01-14T10:00:00.000Z',
  paymentMethod: 'TEST', paymentReference: 'test-reference',
};
let root: Root;
let container: HTMLDivElement;
let get: jest.SpyInstance;
let pay: jest.SpyInstance;
beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  (useAuth as jest.Mock).mockReturnValue({ member: { _id: 'first', memberNick: 'James' }, loading: false });
  get = jest.spyOn(MembershipService.prototype, 'getMembership').mockResolvedValue(null);
  pay = jest.spyOn(MembershipService.prototype, 'activateTestMembership').mockResolvedValue(active);
  localStorage.clear();
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
  jest.restoreAllMocks();
});
async function renderCheckout() {
  await act(async () => root.render(<MemoryRouter initialEntries={['/membership-checkout?plan=unlimited']}><MembershipCheckoutPage /></MemoryRouter>));
}
test('selected plan activates only after test pay and displays the current plan', async () => {
  await renderCheckout();
  expect(pay).not.toHaveBeenCalled();
  expect(container.textContent).toContain('Test payment — no money charged.');
  const button = Array.from(container.querySelectorAll('button')).find((item) => item.textContent === 'Pay $49.00 (test)');
  expect(button).toBeDefined();
  await act(async () => button!.click());
  expect(pay).toHaveBeenCalledWith('unlimited');
  expect(container.textContent).toContain('Your current plan: Unlimited');
  expect(container.textContent).toContain('Plan already active');
  expect(localStorage.getItem('fitzone-pending-membership:first')).toBeNull();
});
test('revisiting an active plan disables another test payment', async () => {
  get.mockResolvedValue(active);
  await renderCheckout();
  const button = Array.from(container.querySelectorAll('button')).find((item) => item.textContent === 'Plan already active');
  expect(button?.disabled).toBe(true);
  expect(pay).not.toHaveBeenCalled();
  expect(container.textContent).toContain('Your current plan: Unlimited');
});
