import { Route, Switch } from 'react-router-dom';
import HomePage from './screens/homePage';
import ProductsPage from './screens/productsPage';
import OrdersPage from './screens/ordersPage';
import UserPage from './screens/userPage';
import Navigation from './components/headers/Navigation';
import Footer from './components/footer';
import HelpPage from './screens/helpPage';
import '../css/app.css';
import '../css/navbar.css';
import '../css/footer.css';
function App() {
  return (
    <>
      <Navigation />
      <Switch>
        <Route path="/products">
          <ProductsPage />
        </Route>
        <Route path="/orders">
          <OrdersPage />
        </Route>
        <Route path="/member-page">
          <UserPage />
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
    </>
  );
}

export default App;
