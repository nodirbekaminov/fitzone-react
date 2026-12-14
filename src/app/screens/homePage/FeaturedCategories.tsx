import { ArrowOutward } from '@mui/icons-material';
import { Box, Container, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { ProductCollection } from '../../../lib/enums/product.enum';

const categories = [
  {
    id: ProductCollection.SUPPLEMENT,
    title: 'Supplements',
    description: 'Everyday support for your training routine.',
    image: '/assets/category-supplements.webp',
  },
  {
    id: ProductCollection.PROTEIN,
    title: 'Protein',
    description: 'Protein products from the FitZone catalog.',
    image: '/assets/category-protein.webp',
  },
  {
    id: ProductCollection.VITAMIN,
    title: 'Vitamins',
    description: 'Browse the listed vitamin range.',
    image: '/assets/category-vitamins.webp',
  },
  {
    id: ProductCollection.EQUIPMENT,
    title: 'Equipment',
    description: 'Gear for home sessions and gym days.',
    image: '/assets/category-equipment.webp',
  },
  {
    id: ProductCollection.ACCESSORY,
    title: 'Accessories',
    description: 'Useful additions to your training kit.',
    image: '/assets/category-accessories.webp',
  },
  {
    id: ProductCollection.CLOTHING,
    title: 'Activewear',
    description: 'Clothing available in the FitZone catalog.',
    image: '/assets/category-activewear.webp',
  },
  {
    id: ProductCollection.OTHER,
    title: 'More to explore',
    description: 'See other products listed by FitZone.',
    image: '/assets/category-more.webp',
  },
];

export default function FeaturedCategories() {
  return (
    <Box component="section" className="featured-categories" id="categories">
      <Container maxWidth="xl">
        <Box className="featured-categories__heading">
          <Box>
            <Typography className="featured-categories__eyebrow">
              FIND YOUR FIT
            </Typography>
            <Typography component="h2" className="featured-categories__title">
              Shop by category
            </Typography>
          </Box>
          <Typography className="featured-categories__intro">
            Explore every category available in the FitZone catalog.
          </Typography>
        </Box>

        <Box className="featured-categories__grid">
          {categories.map((category, index) => (
            <Link
              className={`category-tile category-tile--${index + 1}`}
              to={`/products?collection=${category.id}`}
              key={category.id}
            >
              <img src={category.image} alt="" loading="lazy" />
              <span className="category-tile__shade" />
              <span className="category-tile__copy">
                <span className="category-tile__description">
                  {category.description}
                </span>
                <strong>{category.title}</strong>
                <span className="category-tile__action">
                  Explore <ArrowOutward aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
