import { ShoppingBag } from '@mui/icons-material';
import { Badge, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export default function Basket() {
  const { totalItems } = useCart();

  return (
    <IconButton
      component={Link}
      to="/cart"
      aria-label={`Shopping bag, ${totalItems} items`}
      className="site-nav__icon-button"
    >
      <Badge badgeContent={totalItems} color="secondary" max={99}>
        <ShoppingBag />
      </Badge>
    </IconButton>
  );
}
