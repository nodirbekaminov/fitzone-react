import {
  CheckroomOutlined,
  FitnessCenterOutlined,
  LocalFireDepartmentOutlined,
  SportsGymnasticsOutlined,
} from '@mui/icons-material';
import { Box, Button, Container, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import '../../../css/about.css';

const categories = [
  {
    icon: <LocalFireDepartmentOutlined aria-hidden="true" />,
    title: 'Sports nutrition',
    description: 'Supplements, protein, and vitamins for training routines.',
  },
  {
    icon: <FitnessCenterOutlined aria-hidden="true" />,
    title: 'Training equipment',
    description: 'Equipment and accessories for workouts at home or in the gym.',
  },
  {
    icon: <CheckroomOutlined aria-hidden="true" />,
    title: 'Activewear',
    description: 'Clothing and other products listed in the FitZone catalog.',
  },
];

export default function AboutPage() {
  return (
    <Box component="main" className="about-page">
      <Container maxWidth="lg">
        <Box className="about-page__hero">
          <Typography className="about-page__eyebrow">ABOUT FITZONE</Typography>
          <Typography component="h1" className="about-page__title">
            Gear and nutrition for your next session.
          </Typography>
          <Typography className="about-page__intro">
            FitZone brings sports nutrition, training equipment, accessories,
            and activewear into one product catalog. Explore product details,
            options, prices, and available stock before adding items to your bag.
          </Typography>
          <Button
            component={Link}
            to="/products"
            variant="contained"
            className="about-page__action"
            endIcon={<SportsGymnasticsOutlined />}
          >
            Explore products
          </Button>
        </Box>

        <Box component="section" className="about-page__categories" aria-labelledby="about-categories-title">
          <Box className="about-page__section-heading">
            <Typography className="about-page__eyebrow">THE CATALOG</Typography>
            <Typography component="h2" id="about-categories-title">
              Find what fits your training
            </Typography>
          </Box>
          <Box className="about-page__grid">
            {categories.map((category, index) => (
              <Box className="about-page__card" key={category.title}>
                <span className="about-page__card-index">0{index + 1}</span>
                <span className="about-page__card-icon">{category.icon}</span>
                <Typography component="h3">{category.title}</Typography>
                <Typography>{category.description}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
