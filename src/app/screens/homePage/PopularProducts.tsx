import { useEffect, useState } from 'react';
import { ArrowForward, FitnessCenter, Visibility } from '@mui/icons-material';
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

export default function PopularProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const productService = new ProductService();

    productService
      .getProducts(
        { page: 1, limit: 4, order: 'productViews' },
        controller.signal
      )
      .then(setProducts)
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
      className="popular-products-frame"
      aria-labelledby="popular-products-title"
    >
      <Container maxWidth="lg">
        <Stack className="popular-products-section">
          <Box className="popular-products-section__heading">
            <Box>
              <Typography className="popular-products-section__eyebrow">
                THE FITZONE FAVORITES
              </Typography>
              <Typography
                component="h2"
                id="popular-products-title"
                className="popular-products-section__title"
              >
                Popular sports products
              </Typography>
              <Typography className="popular-products-section__subtitle">
                Trusted picks for your training and recovery.
              </Typography>
            </Box>
            <Button
              component={Link}
              to="/products"
              className="popular-products-section__all-link"
              endIcon={<ArrowForward />}
            >
              Shop all products
            </Button>
          </Box>

          {loading ? (
            <Typography className="popular-products-message" role="status">
              Loading popular products…
            </Typography>
          ) : hasError ? (
            <Typography className="popular-products-message" role="alert">
              Popular products could not be loaded. Please try again later.
            </Typography>
          ) : products.length === 0 ? (
            <Typography
              className="popular-products-message fitzone-empty-state"
              role="status"
            >
              No popular FitZone products yet. Check back soon.
            </Typography>
          ) : (
            <CssVarsProvider>
              <Box className="popular-products-grid">
                {products.map((product) => (
                  <Link
                    className="popular-product-link"
                    key={product._id}
                    to="/products"
                    aria-label={`Browse ${product.productName}`}
                  >
                    <Card className="popular-product-card" variant="outlined">
                      <Box className="popular-product-card__image-wrap">
                        <Box
                          className="popular-product-card__image-placeholder"
                          aria-hidden="true"
                        >
                          <FitnessCenter />
                          <span>FitZone</span>
                        </Box>
                        {getProductImageUrl(product.productImages[0]) && (
                          <img
                            className="popular-product-card__image"
                            src={getProductImageUrl(product.productImages[0])}
                            alt={product.productName}
                            loading="lazy"
                            onError={(event) => {
                              event.currentTarget.style.display = 'none';
                            }}
                          />
                        )}
                        <span className="popular-product-card__category">
                          {collectionLabels[product.productCollection]}
                        </span>
                      </Box>
                      <CardOverflow className="popular-product-card__details">
                        <Stack className="popular-product-card__main">
                          <Typography
                            component="h3"
                            className="popular-product-card__name"
                          >
                            {product.productName}
                          </Typography>
                          <Typography className="popular-product-card__price">
                            {priceFormatter.format(product.productPrice)}
                          </Typography>
                        </Stack>
                        <Stack
                          className="popular-product-card__meta"
                          direction="row"
                        >
                          <Typography className="popular-product-card__stock">
                            <FitnessCenter aria-hidden="true" />
                            {product.productLeftCount > 0
                              ? 'In stock'
                              : 'Currently unavailable'}
                          </Typography>
                          <Typography className="popular-product-card__views">
                            {product.productViews}
                            <Visibility aria-hidden="true" />
                          </Typography>
                        </Stack>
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
