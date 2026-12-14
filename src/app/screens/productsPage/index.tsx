import { Route, Switch, useRouteMatch } from 'react-router-dom';
import ChosenProduct from './ChosenProduct';
import Products from './Products';
import '../../../css/products.css';

export default function ProductsPage() {
  const { path } = useRouteMatch();

  return (
    <div className="products-page">
      <Switch>
        <Route exact path={path} component={Products} />
        <Route path={`${path}/:productId`} component={ChosenProduct} />
      </Switch>
    </div>
  );
}
