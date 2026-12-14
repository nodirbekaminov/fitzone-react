import { Box, Container, Stack, Typography } from '@mui/material';
import { ProductCollection } from '../../../lib/enums/product.enum';

const collectionLabels: Record<ProductCollection, string> = {
  [ProductCollection.SUPPLEMENT]: 'Supplements',
  [ProductCollection.PROTEIN]: 'Protein',
  [ProductCollection.VITAMIN]: 'Vitamins',
  [ProductCollection.ACCESSORY]: 'Accessories',
  [ProductCollection.EQUIPMENT]: 'Equipment',
  [ProductCollection.CLOTHING]: 'Clothing',
  [ProductCollection.OTHER]: 'Other',
};

export default function Products() {
  return (
    <Box component="section" className="products-listing">
      <Container maxWidth="lg">
        <Stack className="products-listing__content">
          <Typography className="products-listing__eyebrow">
            THE FITZONE SHOP
          </Typography>
          <Typography component="h1" className="products-listing__title">
            Sports nutrition and training gear
          </Typography>
          <Typography className="products-listing__description">
            Explore the FitZone catalog by product category.
          </Typography>
          <Box className="products-listing__categories">
            {Object.values(ProductCollection).map((collection) => (
              <span className="products-listing__category" key={collection}>
                {collectionLabels[collection as ProductCollection]}
              </span>
            ))}
          </Box>
          <Box className="products-listing__catalog-note">
            Product details, availability, and options are shown on each product
            page.
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
