import { Add, Close, Remove, ShoppingBag } from '@mui/icons-material';
import {
  Alert,
  Badge,
  Box,
  Button,
  IconButton,
  Menu,
  Stack,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import OrderService from '../../services/OrderService';
import { getProductImageUrl } from '../../services/ProductService';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'UZS',
    maximumFractionDigits: 0,
  }).format(price);

export default function Basket() {
  const { member } = useAuth();
  const { items, totalItems, subtotal, setItemQuantity, removeItem, clearCart } =
    useCart();
  const history = useHistory();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  const closeBasket = () => {
    setAnchor(null);
    setError('');
  };

  const submitOrder = async () => {
    if (!member) {
      closeBasket();
      history.push('/login');
      return;
    }
    if (items.length === 0 || pending) return;

    setPending(true);
    setError('');
    try {
      await new OrderService().createOrder(items);
      clearCart();
      setAnchor(null);
      history.push('/orders');
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Your order could not be placed. Please try again.'
      );
    } finally {
      setPending(false);
    }
  };

  return (
    <>
      <IconButton
        aria-label={`Shopping bag, ${totalItems} items`}
        aria-haspopup="true"
        aria-expanded={Boolean(anchor)}
        className="site-nav__icon-button"
        onClick={(event) => setAnchor(event.currentTarget)}
      >
        <Badge badgeContent={totalItems} color="secondary" max={99}>
          <ShoppingBag />
        </Badge>
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={closeBasket}
        PaperProps={{
          sx: {
            width: 'min(92vw, 390px)',
            maxHeight: 'min(76vh, 620px)',
            p: 2,
            mt: 1,
            borderRadius: 2,
          },
        }}
      >
        <Stack spacing={1.5}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Typography component="h2" sx={{ color: '#20252c', fontSize: 18, fontWeight: 800 }}>
              Your bag <Typography component="span" sx={{ color: '#79818a', fontSize: 13 }}>({totalItems})</Typography>
            </Typography>
            <IconButton aria-label="Close shopping bag" size="small" onClick={closeBasket}>
              <Close fontSize="small" />
            </IconButton>
          </Stack>

          {error && <Alert severity="error">{error}</Alert>}

          {items.length === 0 ? (
            <Box sx={{ py: 4, textAlign: 'center' }}>
              <Typography sx={{ color: '#20252c', fontWeight: 700 }}>
                Your bag is empty
              </Typography>
              <Typography sx={{ mt: 0.5, color: '#69717b', fontSize: 13 }}>
                Browse FitZone products to get started.
              </Typography>
              <Button
                component={Link}
                to="/products"
                onClick={closeBasket}
                sx={{ mt: 1, color: '#526e22', fontWeight: 800, textTransform: 'none' }}
              >
                Browse products
              </Button>
            </Box>
          ) : (
            <>
              <Stack spacing={1} sx={{ maxHeight: 330, overflowY: 'auto' }}>
                {items.map(({ product, quantity }) => (
                  <Box
                    key={product._id}
                    sx={{ display: 'grid', gridTemplateColumns: '56px minmax(0, 1fr) auto', alignItems: 'center', gap: 1.25, py: 1, borderBottom: '1px solid #e7eaed' }}
                  >
                    {product.productImages[0] ? (
                      <Box
                        component="img"
                        src={getProductImageUrl(product.productImages[0])}
                        alt={product.productName}
                        sx={{ width: 56, height: 56, borderRadius: 1, objectFit: 'cover', bgcolor: '#f4f6f8' }}
                      />
                    ) : (
                      <Box sx={{ width: 56, height: 56, borderRadius: 1, bgcolor: '#f4f6f8' }} aria-hidden="true" />
                    )}
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        component={Link}
                        to={`/products/${product._id}`}
                        onClick={closeBasket}
                        sx={{ display: 'block', overflow: 'hidden', color: '#20252c', fontSize: 13, fontWeight: 750, textDecoration: 'none', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                      >
                        {product.productName}
                      </Typography>
                      <Typography sx={{ mt: 0.25, color: '#69717b', fontSize: 12 }}>
                        {formatPrice(product.productPrice)}
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={0.25} sx={{ mt: 0.5 }}>
                        <IconButton
                          aria-label={`Decrease quantity of ${product.productName}`}
                          size="small"
                          disabled={pending}
                          onClick={() => setItemQuantity(product._id, quantity - 1)}
                        >
                          <Remove fontSize="small" />
                        </IconButton>
                        <Typography aria-label={`Quantity ${quantity}`} sx={{ minWidth: 18, color: '#414850', fontSize: 12, textAlign: 'center' }}>
                          {quantity}
                        </Typography>
                        <IconButton
                          aria-label={`Increase quantity of ${product.productName}`}
                          size="small"
                          disabled={pending || quantity >= product.productLeftCount}
                          onClick={() => setItemQuantity(product._id, quantity + 1)}
                        >
                          <Add fontSize="small" />
                        </IconButton>
                      </Stack>
                    </Box>
                    <IconButton
                      aria-label={`Remove ${product.productName} from bag`}
                      size="small"
                      disabled={pending}
                      onClick={() => removeItem(product._id)}
                    >
                      <Close fontSize="small" />
                    </IconButton>
                  </Box>
                ))}
              </Stack>

              <Stack direction="row" justifyContent="space-between" sx={{ pt: 0.5 }}>
                <Typography sx={{ color: '#69717b', fontSize: 13 }}>Subtotal</Typography>
                <Typography sx={{ color: '#20252c', fontSize: 14, fontWeight: 800 }}>
                  {formatPrice(subtotal)}
                </Typography>
              </Stack>
              {!member && (
                <Alert severity="info" sx={{ fontSize: 12 }}>
                  Sign in is required to place an order.
                </Alert>
              )}
              <Button
                fullWidth
                variant="contained"
                disabled={pending}
                onClick={submitOrder}
                sx={{ mt: 0.5, borderRadius: 1, bgcolor: '#c4f156', color: '#171a1d', fontWeight: 850, textTransform: 'none', '&:hover': { bgcolor: '#d5ff79' } }}
              >
                {pending ? 'Placing order…' : member ? 'Place order' : 'Sign in to order'}
              </Button>
            </>
          )}
        </Stack>
      </Menu>
    </>
  );
}
