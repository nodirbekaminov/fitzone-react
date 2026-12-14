import { FormEvent, useEffect, useState } from 'react';
import { AddShoppingCart, FitnessCenter, Search } from '@mui/icons-material';
import {
  Alert,
  Box,
  Button,
  Container,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import { Link, useHistory, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import ProductService, {
  getProductImageUrl,
} from '../../services/ProductService';
import { ProductCollection } from '../../../lib/enums/product.enum';
import { Product, ProductOrder } from '../../../lib/types/product';

const PAGE_SIZE = 12;

const collectionLabels: Record<ProductCollection, string> = {
  [ProductCollection.SUPPLEMENT]: 'Supplements',
  [ProductCollection.PROTEIN]: 'Protein',
  [ProductCollection.VITAMIN]: 'Vitamins',
  [ProductCollection.ACCESSORY]: 'Accessories',
  [ProductCollection.EQUIPMENT]: 'Equipment',
  [ProductCollection.CLOTHING]: 'Clothing',
  [ProductCollection.OTHER]: 'Other',
};

const collections = Object.values(ProductCollection) as ProductCollection[];
const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'UZS',
  maximumFractionDigits: 0,
});

export default function Products() {
  const { addItem } = useCart();
  const history = useHistory();
  const location = useLocation();
  const [products, setProducts] = useState<Product[]>([]);
  const [searchText, setSearchText] = useState(
    () => new URLSearchParams(location.search).get('search') || ''
  );
  const [search, setSearch] = useState(
    () => new URLSearchParams(location.search).get('search')?.trim() || ''
  );
  const [collection, setCollection] = useState<ProductCollection | ''>(() => {
    const value = new URLSearchParams(location.search).get('collection');
    return collections.find((item) => item === value) || '';
  });
  const [order, setOrder] = useState<ProductOrder>('productViews');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [cartMessage, setCartMessage] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const nextSearch = params.get('search')?.trim() || '';
    const queryCollection = params.get('collection');
    const nextCollection =
      collections.find((item) => item === queryCollection) || '';

    setSearchText(nextSearch);
    setSearch(nextSearch);
    setCollection(nextCollection);
    setPage(1);
  }, [location.search]);

  useEffect(() => {
    const controller = new AbortController();
    const productService = new ProductService();

    setLoading(true);
    setHasError(false);

    productService
      .getProducts(
        {
          page,
          limit: PAGE_SIZE,
          order,
          productCollection: collection || undefined,
          search: search || undefined,
        },
        controller.signal
      )
      .then((data) => {
        if (!controller.signal.aborted) setProducts(data);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setHasError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [collection, order, page, retry, search]);

  const updateUrlFilters = (
    nextSearch: string,
    nextCollection: ProductCollection | ''
  ) => {
    const params = new URLSearchParams(location.search);
    if (nextSearch) params.set('search', nextSearch);
    else params.delete('search');
    if (nextCollection) params.set('collection', nextCollection);
    else params.delete('collection');

    const query = params.toString();
    history.replace({
      pathname: location.pathname,
      search: query ? `?${query}` : '',
      hash: location.hash,
    });
  };

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextSearch = searchText.trim();
    setPage(1);
    setSearch(nextSearch);
    updateUrlFilters(nextSearch, collection);
  };

  const updateCollection = (value: string) => {
    const nextCollection = (value as ProductCollection) || '';
    setPage(1);
    setCollection(nextCollection);
    updateUrlFilters(search, nextCollection);
  };

  const updateOrder = (value: string) => {
    setPage(1);
    setOrder(value as ProductOrder);
  };

  const addToCart = (product: Product) => {
    const added = addItem(product, 1);
    setCartMessage(
      added
        ? `${product.productName} added to your cart.`
        : `Could not add ${product.productName}. Check its available stock.`
    );
  };

  const canGoNext = products.length === PAGE_SIZE;

  return (
    <Box component="main" className="fitzone-catalog">
      <Box className="fitzone-catalog__hero">
        <Container maxWidth="lg">
          <Stack className="fitzone-catalog__hero-content">
            <Typography className="fitzone-catalog__eyebrow">
              FITZONE / SHOP
            </Typography>
            <Typography component="h1" className="fitzone-catalog__title">
              Performance starts with the right gear.
            </Typography>
            <Typography className="fitzone-catalog__intro">
              Explore sports nutrition, training equipment, accessories, and
              activewear from the FitZone catalog.
            </Typography>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" className="fitzone-catalog__body">
        <Box
          component="form"
          className="fitzone-catalog__toolbar"
          onSubmit={submitSearch}
        >
          <Box className="fitzone-catalog__search">
            <label
              className="fitzone-catalog__visually-hidden"
              htmlFor="product-search"
            >
              Search products
            </label>
            <input
              id="product-search"
              type="search"
              value={searchText}
              placeholder="Search products"
              onChange={(event) => setSearchText(event.target.value)}
            />
            <Button
              type="submit"
              className="fitzone-catalog__search-button"
              aria-label="Search products"
            >
              <Search />
              <span>Search</span>
            </Button>
          </Box>

          <label className="fitzone-catalog__control">
            <span>Category</span>
            <select
              value={collection}
              onChange={(event) => updateCollection(event.target.value)}
            >
              <option value="">All categories</option>
              {collections.map((option) => (
                <option value={option} key={option}>
                  {collectionLabels[option]}
                </option>
              ))}
            </select>
          </label>

          <label className="fitzone-catalog__control">
            <span>Sort by</span>
            <select
              value={order}
              onChange={(event) => updateOrder(event.target.value)}
            >
              <option value="productViews">Most viewed</option>
              <option value="productPrice">Price: low to high</option>
            </select>
          </label>
        </Box>

        {cartMessage && (
          <Alert
            className="fitzone-catalog__cart-message"
            severity={
              cartMessage.startsWith('Could not') ? 'warning' : 'success'
            }
            onClose={() => setCartMessage('')}
          >
            {cartMessage}
          </Alert>
        )}

        <Stack className="fitzone-catalog__results-heading" direction="row">
          <Typography component="h2">Shop all products</Typography>
          {!loading && !hasError && (
            <Typography className="fitzone-catalog__page-count">
              Page {page} · {products.length} products
            </Typography>
          )}
        </Stack>

        {loading ? (
          <Box
            className="fitzone-catalog__grid"
            role="status"
            aria-label="Loading products"
            aria-live="polite"
          >
            {Array.from({ length: 8 }).map((_, index) => (
              <Box className="fitzone-product-skeleton" key={index}>
                <Skeleton
                  variant="rectangular"
                  className="fitzone-product-skeleton__image"
                />
                <Skeleton width="65%" height={24} />
                <Skeleton width="42%" height={25} />
                <Skeleton width="100%" height={42} />
              </Box>
            ))}
          </Box>
        ) : hasError ? (
          <Box className="fitzone-catalog__state" role="alert">
            <Typography component="h3">
              The catalog could not be loaded.
            </Typography>
            <Typography>Check your connection and try again.</Typography>
            <Button
              className="fitzone-catalog__retry"
              variant="contained"
              onClick={() => setRetry((attempt) => attempt + 1)}
            >
              Try again
            </Button>
          </Box>
        ) : products.length === 0 ? (
          <Box
            className="fitzone-catalog__state fitzone-catalog__state--empty"
            role="status"
          >
            <FitnessCenter aria-hidden="true" />
            <Typography component="h3">No products found</Typography>
            <Typography>
              Try another search or choose a different category.
            </Typography>
            {page > 1 && (
              <Button onClick={() => setPage((currentPage) => currentPage - 1)}>
                Return to the previous page
              </Button>
            )}
          </Box>
        ) : (
          <Box className="fitzone-catalog__grid">
            {products.map((product) => {
              const imageUrl = getProductImageUrl(product.productImages[0]);

              return (
                <Box className="fitzone-product-card" key={product._id}>
                  <Link
                    className="fitzone-product-card__image-link"
                    to={`/products/${product._id}`}
                    aria-label={`View ${product.productName} details`}
                  >
                    <Box className="fitzone-product-card__image-wrap">
                      <Box
                        className="fitzone-product-card__image-placeholder"
                        aria-hidden="true"
                      >
                        <FitnessCenter />
                        <span>FITZONE</span>
                      </Box>
                      {imageUrl && (
                        <img
                          className="fitzone-product-card__image"
                          src={imageUrl}
                          alt={product.productName}
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.style.display = 'none';
                          }}
                        />
                      )}
                      <span className="fitzone-product-card__category">
                        {collectionLabels[product.productCollection]}
                      </span>
                    </Box>
                  </Link>

                  <Box className="fitzone-product-card__details">
                    <Link
                      className="fitzone-product-card__title-link"
                      to={`/products/${product._id}`}
                    >
                      <Typography
                        component="h3"
                        className="fitzone-product-card__title"
                      >
                        {product.productName}
                      </Typography>
                    </Link>
                    <Typography className="fitzone-product-card__price">
                      {priceFormatter.format(product.productPrice)}
                    </Typography>
                    <Typography
                      className={
                        product.productLeftCount > 0
                          ? 'fitzone-product-card__stock is-available'
                          : 'fitzone-product-card__stock'
                      }
                    >
                      {product.productLeftCount > 0
                        ? `${product.productLeftCount} in stock`
                        : 'Currently unavailable'}
                    </Typography>
                    <Button
                      className="fitzone-product-card__add-button"
                      variant="contained"
                      startIcon={<AddShoppingCart />}
                      disabled={product.productLeftCount <= 0}
                      onClick={() => addToCart(product)}
                    >
                      Add to cart
                    </Button>
                  </Box>
                </Box>
              );
            })}
          </Box>
        )}

        {!loading && !hasError && products.length > 0 && (
          <Stack
            className="fitzone-catalog__pagination"
            direction="row"
            justifyContent="space-between"
          >
            <Button
              disabled={page <= 1}
              onClick={() =>
                setPage((currentPage) => Math.max(1, currentPage - 1))
              }
            >
              Previous
            </Button>
            <Typography>Page {page}</Typography>
            <Button
              disabled={!canGoNext}
              onClick={() => setPage((currentPage) => currentPage + 1)}
            >
              Next
            </Button>
          </Stack>
        )}
      </Container>
    </Box>
  );
}
