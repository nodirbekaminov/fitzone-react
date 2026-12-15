import { act } from 'react-dom/test-utils';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, useHistory } from 'react-router-dom';
import OrdersPage from './index';

jest.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ member: null, loading: false }),
}));
jest.mock('./PausedOrders', () => () => null);
jest.mock('./ProcessOrders', () => () => null);
jest.mock('./FinishedOrders', () => () => null);
jest.mock('./MembershipPlans', () => () => null);

function Harness() {
  const history = useHistory();
  return <>
    <button onClick={() => history.push('/orders?tab=membership')}>My plan</button>
    <OrdersPage />
  </>;
}

test('My plan selects memberships even after changing tabs on the same orders URL', async () => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  try {
    await act(async () => root.render(
      <MemoryRouter initialEntries={['/orders?tab=membership']}>
        <Harness />
      </MemoryRouter>
    ));
    const selectedTab = () => container.querySelector('[role="tab"][aria-selected="true"]')?.textContent;
    expect(selectedTab()).toBe('Membership plans');
    const paused = Array.from(container.querySelectorAll<HTMLButtonElement>('[role="tab"]'))
      .find((button) => button.textContent === 'Paused');
    await act(async () => paused!.click());
    expect(selectedTab()).toBe('Paused');
    await act(async () => container.querySelector('button')!.click());
    expect(selectedTab()).toBe('Membership plans');
  } finally {
    act(() => root.unmount());
    container.remove();
  }
});
