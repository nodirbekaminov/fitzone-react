import { useEffect, useState } from 'react';
import {
  ArrowBack,
  Add,
  CheckCircleOutline,
  Remove,
  ShoppingBag,
  Visibility,
} from '@mui/icons-material';
import {
  Alert,
  Box,
  Button,
  Container,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import ProductService, {
  getProductImageUrl,
} from '../../services/ProductService';
import { ProductCollection } from '../../../lib/enums/product.enum';
import { Product } from '../../../lib/types/product';

const collectionLabels: Record<ProductCollection, string> = {
  [ProductCollection.SUPPLEMENT]: 'Supplements',
  [ProductCollection.PROTEIN]: 'Protein',
  [ProductCollection.VITAMIN]: 'Vitamins',
  [ProductCollection.ACCESSORY]: 'Accessories',
  [ProductCollection.EQUIPMENT]: 'Equipment',
  [ProductCollection.CLOTHING]: 'Clothing',
  [ProductCollection.OTHER]: 'Other',
};

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'UZS',
  maximumFractionDigits: 0,
});

export default function ChosenProduct() {
  const { productId } = useParams<{ productId: string }>();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);
  const [cartError, setCartError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const productService = new ProductService();

    setLoading(true);
    setHasError(false);
    setProduct(null);
    setSelectedImage(0);
    setQuantity(1);
    setAdded(false);
    setCartError(false);

    productService
      .getProduct(productId, controller.signal)
      .then(setProduct)
      .catch(() => {
        if (controller.signal.aborted) return;
        setHasError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [productId]);

  const available = product ? product.productLeftCount > 0 : false;
  const images = product?.productImages ?? [];
  const selectedImageUrl = product
    ? getProductImageUrl(images[selectedImage])
    : '';

  const addToCart = () => {
    if (!product) return;
    const success = addItem(product, quantity);
    setAdded(success);
    setCartError(!success);
  };

  return (
    <Box component="main" className="chosen-product-page">
      <Container maxWidth="lg">
        <Button
          component={Link}
          to="/products"
          className="chosen-product-back"
          startIcon={<ArrowBack />}
        >
          Back to products
        </Button>

        {loading ? (
          <Box className="chosen-product-state" role="status">
            Loading product details…
          </Box>
        ) : hasError || !product ? (
          <Box className="chosen-product-state chosen-product-state--error">
            <Typography component="h1">Product unavailable</Typography>
            <Typography>
              This product could not be found or is no longer available.
            </Typography>
            <Button component={Link} to="/products">
              Browse products
            </Button>
          </Box>
        ) : (
          <Box className="chosen-product-layout">
            <Stack className="chosen-product-gallery">
              <Box className="chosen-product-image-frame">
                <Box className="chosen-product-image-placeholder" aria-hidden="true">
                  <ShoppingBag />
                  <span>FitZone</span>
                </Box>
                {selectedImageUrl && (
                  <img
                    className="chosen-product-image"
                    src={selectedImageUrl}
                    alt={product.productName}
                    onError={(event) => {
                      event.currentTarget.style.display = 'none';
                    }}
                  />
                )}
              </Box>
              {images.length > 1 && (
                <Stack
                  className="chosen-product-thumbnails"
                  direction="row"
                  aria-label="Product images"
                >
                  {images.map((image, index) => (
                    <button
                      className={
                        selectedImage === index
                          ? 'chosen-product-thumbnail is-selected'
                          : 'chosen-product-thumbnail'
                      }
                      type="button"
                      key={`${image}-${index}`}
                      aria-label={`View image ${index + 1}`}
                      aria-pressed={selectedImage === index}
                      onClick={() => setSelectedImage(index)}
                    >
                      <img
                        src={getProductImageUrl(image)}
                        alt=""
                        loading="lazy"
                      />
                    </button>
                  ))}
                </Stack>
              )}
            </Stack>

            <Stack className="chosen-product-details">
              <Typography className="chosen-product-category">
                {collectionLabels[product.productCollection]}
              </Typography>
              <Typography component="h1" className="chosen-product-title">
                {product.productName}
              </Typography>
              <Stack
                className="chosen-product-views"
                direction="row"
                alignItems="center"
              >
                <Visibility aria-hidden="true" />
                <span>{product.productViews} views</span>
              </Stack>
              <Typography className="chosen-product-price">
                {priceFormatter.format(product.productPrice)}
              </Typography>
              <Typography className="chosen-product-description">
                {product.productDesc ||
                  'Explore the product details and specifications below.'}
              </Typography>

              <Box className="chosen-product-options">
                <Typography className="chosen-product-options__label">
                  Product options
                </Typography>
                <Stack direction="row" className="chosen-product-option-list">
                  <span>Size: {product.productSize}</span>
                  <span>Volume: {product.productVolume}</span>
                </Stack>
              </Box>

              <Box
                className={
                  available
                    ? 'chosen-product-availability is-available'
                    : 'chosen-product-availability'
                }
                role="status"
              >
                <span className="chosen-product-availability__dot" />
                {available
                  ? `${product.productLeftCount} available`
                  : 'Currently unavailable'}
              </Box>

              <Stack className="chosen-product-purchase" direction="row">
                <Stack
                  className="chosen-product-quantity"
                  direction="row"
                  alignItems="center"
                >
                  <IconButton
                    aria-label="Decrease quantity"
                    disabled={!available || quantity <= 1}
                    onClick={() => setQuantity((count) => Math.max(1, count - 1))}
                  >
                    <Remove />
                  </IconButton>
                  <span aria-live="polite">{quantity}</span>
                  <IconButton
                    aria-label="Increase quantity"
                    disabled={
                      !available || quantity >= product.productLeftCount
                    }
                    onClick={() =>
                      setQuantity((count) =>
                        Math.min(product.productLeftCount, count + 1)
                      )
                    }
                  >
                    <Add />
                  </IconButton>
                </Stack>
                <Button
                  className="chosen-product-add-button"
                  variant="contained"
                  startIcon={<ShoppingBag />}
                  disabled={!available}
                  onClick={addToCart}
                >
                  Add to cart
                </Button>
              </Stack>

              {added && (
                <Alert
                  className="chosen-product-alert"
                  icon={<CheckCircleOutline />}
                  severity="success"
                >
                  Added to your local cart.
                </Alert>
              )}
              {cartError && (
                <Alert className="chosen-product-alert" severity="warning">
                  Cart quantity cannot exceed available stock.
                </Alert>
              )}
            </Stack>
          </Box>
        )}
      </Container>
    </Box>
  );
}
