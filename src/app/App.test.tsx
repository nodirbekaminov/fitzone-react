import { act } from 'react-dom/test-utils';
import { createRoot, Root } from 'react-dom/client';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { store } from './store';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import AuthService from './services/AuthService';
import App from './App';

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  jest.spyOn(AuthService.prototype, 'getMemberDetail')
    .mockRejectedValue(new Error('Not signed in'));
  localStorage.clear();
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  jest.restoreAllMocks();
});

test.each([
  ['/about', 'Helping you feel stronger, one session at a time.'],
  ['/contact', 'We’re here to help.'],
  ['/help', 'Help center'],
  ['/unknown-page', 'Help center'],
  ['/signup', 'Create your account'],
])('renders the real app at %s with its required providers', async (path, heading) => {
  await act(async () => root.render(
    <Provider store={store}>
      <CartProvider>
        <AuthProvider>
          <MemoryRouter initialEntries={[path]}>
            <App />
          </MemoryRouter>
        </AuthProvider>
      </CartProvider>
    </Provider>
  ));
  const headings = Array.from(document.querySelectorAll('h1'))
    .map((element) => element.textContent);
  expect(headings).toContain(heading);
  expect(document.querySelector('nav[aria-label="Main navigation"]')).not.toBeNull();
  expect(document.querySelector('footer')).not.toBeNull();
});
