import { useEffect, useState } from 'react';
import { ArrowForward, FitnessCenter } from '@mui/icons-material';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import Card from '@mui/joy/Card';
import CardOverflow from '@mui/joy/CardOverflow';
import { CssVarsProvider } from '@mui/joy/styles';
import { Link } from 'react-router-dom';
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

export default function NewProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const productService = new ProductService();

    productService
      .getProducts(
        { page: 1, limit: 50, order: 'productViews' },
        controller.signal
      )
      .then((data) => {
        const newest = [...data]
          .sort((first, second) => {
            const firstDate = Date.parse(first.createdAt) || 0;
            const secondDate = Date.parse(second.createdAt) || 0;
            return secondDate - firstDate;
          })
          .slice(0, 4);
        setProducts(newest);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setHasError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  return (
    <Box
      component="section"
      className="new-products-frame"
      aria-labelledby="new-products-title"
    >
      <Container maxWidth="lg">
        <Stack className="new-products-section">
          <Box className="new-products-section__heading">
            <Box>
              <Typography className="new-products-section__eyebrow">
                JUST ADDED TO FITZONE
              </Typography>
              <Typography
                component="h2"
                id="new-products-title"
                className="new-products-section__title"
              >
                New arrivals
              </Typography>
              <Typography className="new-products-section__subtitle">
                Fresh sports nutrition, training gear, and activewear.
              </Typography>
            </Box>
            <Button
              component={Link}
              to="/products"
              className="new-products-section__all-link"
              endIcon={<ArrowForward />}
            >
              Shop all products
            </Button>
          </Box>

          {loading ? (
            <Typography className="new-products-message" role="status">
              Loading new products…
            </Typography>
          ) : hasError ? (
            <Typography className="new-products-message" role="alert">
              New products could not be loaded. Please try again later.
            </Typography>
          ) : products.length === 0 ? (
            <Typography
              className="new-products-message fitzone-empty-state"
              role="status"
            >
              No new sports products yet. Check back soon.
            </Typography>
          ) : (
            <CssVarsProvider>
              <Box className="new-products-grid">
                {products.map((product) => (
                  <Link
                    className="new-product-link"
                    key={product._id}
                    to="/products"
                    aria-label={`Browse ${product.productName}`}
                  >
                    <Card className="new-product-card" variant="outlined">
                      <Box className="new-product-card__image-wrap">
                        <Box
                          className="new-product-card__image-placeholder"
                          aria-hidden="true"
                        >
                          <FitnessCenter />
                          <span>FitZone</span>
                        </Box>
                        {getProductImageUrl(product.productImages[0]) && (
                          <img
                            className="new-product-card__image"
                            src={getProductImageUrl(product.productImages[0])}
                            alt={product.productName}
                            loading="lazy"
                            onError={(event) => {
                              event.currentTarget.style.display = 'none';
                            }}
                          />
                        )}
                        <span className="new-product-card__badge">New</span>
                        <span className="new-product-card__category">
                          {collectionLabels[product.productCollection]}
                        </span>
                      </Box>
                      <CardOverflow className="new-product-card__details">
                        <Stack className="new-product-card__main">
                          <Typography
                            component="h3"
                            className="new-product-card__name"
                          >
                            {product.productName}
                          </Typography>
                          <Typography className="new-product-card__price">
                            {priceFormatter.format(product.productPrice)}
                          </Typography>
                        </Stack>
                        <Typography className="new-product-card__stock">
                          <FitnessCenter aria-hidden="true" />
                          {product.productLeftCount > 0
                            ? 'In stock'
                            : 'Currently unavailable'}
                        </Typography>
                      </CardOverflow>
                    </Card>
                  </Link>
                ))}
              </Box>
            </CssVarsProvider>
          )}
        </Stack>
      </Container>
    </Box>
  );
}
