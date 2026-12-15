import { act } from 'react-dom/test-utils';
import { createRoot, Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import Navigation from './Navigation';
import Hero from '../../screens/homePage/Hero';
import { useAuth } from '../../context/AuthContext';

jest.mock('../../context/AuthContext', () => ({ useAuth: jest.fn() }));
jest.mock('./Basket', () => () => <span>Basket</span>);

let root: Root;
let container: HTMLDivElement;
beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

test.each([
  ['anonymous', null, false, 2],
  ['signed in', { _id: 'member', memberNick: 'James' }, false, 0],
  ['loading', null, true, 0],
])('%s sees the correct signup links and no header search', async (_, member, loading, expected) => {
  (useAuth as jest.Mock).mockReturnValue({ member, loading, logout: jest.fn() });
  await act(async () => root.render(<MemoryRouter><Navigation /><Hero /></MemoryRouter>));
  expect(container.querySelectorAll('a[href="/signup"]')).toHaveLength(expected as number);
  expect(container.querySelector('[aria-label="Open search"]')).toBeNull();
  expect(container.querySelector('[aria-label="Close search"]')).toBeNull();
});

test('signed-in account menu links My plan to the membership tab', async () => {
  (useAuth as jest.Mock).mockReturnValue({
    member: { _id: 'member', memberNick: 'James' },
    loading: false,
    logout: jest.fn(),
  });
  await act(async () => root.render(<MemoryRouter><Navigation /></MemoryRouter>));
  await act(async () => {
    (container.querySelector('[aria-label="Open account menu"]') as HTMLButtonElement).click();
  });
  const link = document.querySelector('a[href="/orders?tab=membership"]');
  expect(link?.textContent).toBe('My plan');
});
