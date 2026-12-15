import { act } from 'react-dom/test-utils';
import { createRoot, Root } from 'react-dom/client';
import { useMembership } from './useMembership';
import MembershipService from '../services/MembershipService';
import { Membership } from '../../lib/types/membership';
import { clearPendingMembership, getPendingMembership, savePendingMembership } from '../../lib/data/pendingMembership';

const active: Membership = {
  planId: 'unlimited', planName: 'Unlimited', price: 49, currency: 'USD', status: 'ACTIVE',
  startedAt: '2026-12-15T10:00:00.000Z', expiresAt: '2027-01-14T10:00:00.000Z',
  paymentMethod: 'TEST', paymentReference: 'test-reference',
};

function Harness({ memberId }: { memberId?: string }) {
  const { membership, loading, paying, error, activate, refresh } = useMembership(memberId);
  return <>
    <span>{loading ? 'loading' : membership?.planName || 'none'}</span>
    <span>{error}</span>
    <button disabled={loading || paying} onClick={() => activate('unlimited')}>Pay</button>
    <button onClick={refresh}>Refresh</button>
  </>;
}

let container: HTMLDivElement;
let root: Root;
let get: jest.SpyInstance;
let pay: jest.SpyInstance;

beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  get = jest.spyOn(MembershipService.prototype, 'getMembership').mockResolvedValue(null);
  pay = jest.spyOn(MembershipService.prototype, 'activateTestMembership').mockResolvedValue(active);
  localStorage.clear();
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  jest.restoreAllMocks();
});

test('only pays on click, blocks duplicate submission and reloads persisted membership', async () => {
  await act(async () => root.render(<Harness memberId="first" />));
  expect(container.textContent).toContain('none');
  expect(pay).not.toHaveBeenCalled();
  await act(async () => {
    container.querySelectorAll('button')[0].click();
    container.querySelectorAll('button')[0].click();
  });
  expect(pay).toHaveBeenCalledTimes(1);
  expect(pay).toHaveBeenCalledWith('unlimited');
  expect(container.textContent).toContain('Unlimited');
  get.mockResolvedValue(active);
  await act(async () => container.querySelectorAll('button')[1].click());
  expect(container.textContent).toContain('Unlimited');
  expect(pay).toHaveBeenCalledTimes(1);
});

test('ignores another account’s late membership response and clears on logout', async () => {
  let resolveFirst: (membership: Membership) => void = () => undefined;
  get.mockImplementationOnce(() => new Promise((resolve) => { resolveFirst = resolve; }));
  await act(async () => root.render(<Harness memberId="first" />));
  await act(async () => root.render(<Harness memberId="second" />));
  await act(async () => resolveFirst(active));
  expect(container.textContent).toContain('none');
  expect(container.textContent).not.toContain('Unlimited');
  await act(async () => root.render(<Harness />));
  expect(container.textContent).toContain('none');
});

test('ignores late payment success after changing accounts and exposes payment failure', async () => {
  let resolvePayment: (membership: Membership) => void = () => undefined;
  pay.mockImplementationOnce(() => new Promise((resolve) => { resolvePayment = resolve; }));
  await act(async () => root.render(<Harness memberId="first" />));
  act(() => container.querySelectorAll('button')[0].click());
  await act(async () => root.render(<Harness memberId="second" />));
  await act(async () => resolvePayment(active));
  expect(container.textContent).not.toContain('Unlimited');
  pay.mockRejectedValueOnce(new Error('Test payment failed'));
  await act(async () => container.querySelectorAll('button')[0].click());
  expect(container.textContent).toContain('Test payment failed');
});

test('pending plans stay separate per account and clearing one preserves the other', () => {
  savePendingMembership('first', 'unlimited');
  savePendingMembership('second', 'starter');
  clearPendingMembership('first');
  expect(getPendingMembership('first')).toBeNull();
  expect(getPendingMembership('second')?.planId).toBe('starter');
});
