import { Route, Switch, useHistory, useLocation } from 'react-router-dom';
import HomePage from './screens/homePage';
import ProductsPage from './screens/productsPage';
import OrdersPage from './screens/ordersPage';
import UserPage from './screens/userPage';
import Navigation from './components/headers/Navigation';
import Footer from './components/footer';
import HelpPage from './screens/helpPage';
import AboutPage from './screens/aboutPage';
import ContactPage from './screens/contactPage';
import AuthenticationModal from './components/auth';
import MembershipCheckoutPage from './screens/membershipCheckout';
import '../css/app.css';
import '../css/navbar.css';
import '../css/footer.css';
function App() {
  const location = useLocation();
  const history = useHistory();
  const authState = location.state as
    | {
        returnTo?: { pathname: string; search?: string; hash?: string };
        scrollY?: number;
      }
    | undefined;
  const authenticationMode =
    location.pathname === '/signup'
      ? 'signup'
      : location.pathname === '/login'
        ? 'login'
        : null;
  const routeLocation =
    authenticationMode && authState?.returnTo
      ? { ...location, ...authState.returnTo }
      : location;

  const closeAuthentication = () => {
    const returnTo = authState?.returnTo || { pathname: '/' };
    history.replace(returnTo);
    window.requestAnimationFrame(() => {
      window.scrollTo(0, authState?.scrollY || 0);
    });
  };

  const finishAuthentication = () => {
    const planId = new URLSearchParams(location.search).get('plan');
    if (planId) {
      history.replace(`/membership-checkout?plan=${encodeURIComponent(planId)}`);
      return;
    }
    closeAuthentication();
  };

  return (
    <>
      <Navigation />
      <Switch location={routeLocation}>
        <Route path="/membership-checkout">
          <MembershipCheckoutPage />
        </Route>
        <Route path="/products">
          <ProductsPage />
        </Route>
        <Route path="/orders">
          <OrdersPage />
        </Route>
        <Route path="/member-page">
          <UserPage />
        </Route>
        <Route exact path="/about">
          <AboutPage />
        </Route>
        <Route exact path="/contact">
          <ContactPage />
        </Route>
        <Route path="/help">
          <HelpPage />
        </Route>
        <Route exact path="/">
          <HomePage />
        </Route>
        <Route>
          <HelpPage />
        </Route>
      </Switch>
      <Footer />
      <AuthenticationModal
        open={authenticationMode !== null}
        mode={authenticationMode === 'signup' ? 'signup' : 'login'}
        onClose={closeAuthentication}
        onSuccess={finishAuthentication}
        onModeChange={(mode) =>
          history.push(
            {
              pathname: mode === 'signup' ? '/signup' : '/login',
              search: location.search,
              state: location.state,
            }
          )
        }
      />
    </>
  );
}

export default App;
