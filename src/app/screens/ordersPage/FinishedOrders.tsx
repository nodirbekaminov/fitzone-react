import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Link,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import TabPanel from '@mui/lab/TabPanel';
import { Link as RouterLink } from 'react-router-dom';
import { OrderStatus } from '../../../lib/enums/order.enum';
import { Order } from '../../../lib/types/order';
import { useAuth } from '../../context/AuthContext';
import OrderService from '../../services/OrderService';
import { getProductImageUrl } from '../../services/ProductService';
import OrderEmptyState from './OrderEmptyState';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'UZS',
    maximumFractionDigits: 0,
  }).format(price);

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

export default function FinishedOrders({
  refreshKey,
}: {
  refreshKey: number;
}) {
  const { member, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [requestKey, setRequestKey] = useState(0);

  useEffect(() => {
    if (authLoading) return;
    if (!member) {
      setOrders([]);
      setLoading(false);
      setError('');
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError('');

    new OrderService()
      .getMyOrders(
        { page: 1, limit: 12, orderStatus: OrderStatus.FINISH },
        controller.signal
      )
      .then(setOrders)
      .catch((requestError) => {
        if (controller.signal.aborted) return;
        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Finished orders could not be loaded.'
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [authLoading, member, refreshKey, requestKey]);

  return (
    <TabPanel value="FINISH" className="orders-page__tab-panel">
      {loading ? (
        <Stack spacing={2} aria-label="Loading finished orders" role="status">
          {[0, 1].map((item) => (
            <Box
              key={item}
              sx={{
                display: 'flex',
                gap: 2,
                border: '1px solid #e1e5e8',
                borderRadius: 2,
                p: 2,
              }}
            >
              <Skeleton variant="rounded" width={84} height={84} />
              <Box sx={{ flex: 1 }}>
                <Skeleton width="45%" />
                <Skeleton width="70%" />
                <Skeleton width="30%" />
              </Box>
            </Box>
          ))}
        </Stack>
      ) : error ? (
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => setRequestKey((key) => key + 1)}
            >
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      ) : !member ? (
        <Alert
          severity="info"
          action={
            <Button
              component={RouterLink}
              to="/login"
              color="inherit"
              size="small"
            >
              Sign in
            </Button>
          }
        >
          Sign in to view orders linked to your account.
        </Alert>
      ) : orders.length === 0 ? (
        <OrderEmptyState
          title="No finished orders"
          description="Completed orders will appear here."
        />
      ) : (
        <Stack spacing={2}>
          {orders.map((order) => {
            const lines = order.orderItems ?? [];
            const itemSubtotal = lines.reduce(
              (total, line) => total + line.itemPrice * line.itemQuantity,
              0
            );

            return (
              <Box
                key={order._id}
                component="article"
                sx={{
                  overflow: 'hidden',
                  border: '1px solid #e1e5e8',
                  borderRadius: 2,
                  bgcolor: '#fff',
                }}
              >
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  justifyContent="space-between"
                  sx={{ gap: 1, borderBottom: '1px solid #e7eaed', px: 2, py: 1.5 }}
                >
                  <Box>
                    <Typography sx={{ color: '#20252c', fontSize: 14, fontWeight: 800 }}>
                      Order #{order._id.slice(-8).toUpperCase()}
                    </Typography>
                    <Typography sx={{ mt: 0.25, color: '#69717b', fontSize: 12 }}>
                      Placed {formatDate(order.createdAt)}
                    </Typography>
                  </Box>
                  <Typography
                    sx={{
                      alignSelf: { xs: 'flex-start', sm: 'center' },
                      borderRadius: 10,
                      px: 1.25,
                      py: 0.5,
                      bgcolor: '#eaf4ed',
                      color: '#31714e',
                      fontSize: 11,
                      fontWeight: 800,
                    }}
                  >
                    FINISHED
                  </Typography>
                </Stack>

                <Stack spacing={1.5} sx={{ p: 2 }}>
                  {lines.map((line) => {
                    const product = order.productData?.find(
                      (candidate) => candidate._id === String(line.productId)
                    );
                    const productTitle =
                      product?.productName ?? 'Product details unavailable';

                    return (
                      <Stack
                        key={line._id}
                        direction="row"
                        alignItems="center"
                        spacing={1.5}
                      >
                        {product?.productImages[0] ? (
                          <Box
                            component="img"
                            src={getProductImageUrl(product.productImages[0])}
                            alt={product.productName}
                            sx={{
                              width: 64,
                              height: 64,
                              flex: '0 0 64px',
                              borderRadius: 1.5,
                              objectFit: 'cover',
                              bgcolor: '#f4f6f8',
                            }}
                          />
                        ) : (
                          <Box
                            sx={{
                              width: 64,
                              height: 64,
                              flex: '0 0 64px',
                              borderRadius: 1.5,
                              bgcolor: '#f4f6f8',
                            }}
                            aria-hidden="true"
                          />
                        )}
                        <Box sx={{ minWidth: 0, flex: 1 }}>
                          {product ? (
                            <Link
                              component={RouterLink}
                              to={`/products/${product._id}`}
                              underline="hover"
                              sx={{ color: '#20252c', fontSize: 13, fontWeight: 750 }}
                            >
                              {productTitle}
                            </Link>
                          ) : (
                            <Typography sx={{ color: '#20252c', fontSize: 13, fontWeight: 750 }}>
                              {productTitle}
                            </Typography>
                          )}
                          <Typography sx={{ mt: 0.25, color: '#69717b', fontSize: 12 }}>
                            {line.itemQuantity} × {formatPrice(line.itemPrice)}
                          </Typography>
                        </Box>
                        <Typography sx={{ color: '#20252c', fontSize: 13, fontWeight: 750, whiteSpace: 'nowrap' }}>
                          {formatPrice(line.itemQuantity * line.itemPrice)}
                        </Typography>
                      </Stack>
                    );
                  })}

                  <Stack
                    spacing={0.75}
                    sx={{ mt: 0.5, borderTop: '1px solid #e7eaed', pt: 1.5 }}
                  >
                    <Stack direction="row" justifyContent="space-between">
                      <Typography sx={{ color: '#69717b', fontSize: 12 }}>Items</Typography>
                      <Typography sx={{ color: '#414850', fontSize: 12 }}>
                        {formatPrice(itemSubtotal)}
                      </Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography sx={{ color: '#69717b', fontSize: 12 }}>
                        Delivery
                      </Typography>
                      <Typography sx={{ color: '#414850', fontSize: 12 }}>
                        {formatPrice(order.orderDelivery)}
                      </Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography sx={{ color: '#20252c', fontSize: 13, fontWeight: 800 }}>
                        Order total
                      </Typography>
                      <Typography sx={{ color: '#20252c', fontSize: 13, fontWeight: 800 }}>
                        {formatPrice(order.orderTotal)}
                      </Typography>
                    </Stack>
                  </Stack>
                </Stack>
              </Box>
            );
          })}
        </Stack>
      )}
    </TabPanel>
  );
}
