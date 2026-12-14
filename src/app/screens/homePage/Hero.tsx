import { ArrowForward, PlayArrow } from '@mui/icons-material';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

const heroImagePriority = { fetchpriority: 'high' };

export default function Hero() {
  return (
    <Box component="section" className="home-hero">
      <Container maxWidth="xl" className="home-hero__container">
        <Stack className="home-hero__content">
          <Typography className="home-hero__eyebrow">
            EQUIPMENT · NUTRITION · PERFORMANCE
          </Typography>
          <Typography component="h1" className="home-hero__title">
            Your next level
            <br />
            <span>starts here.</span>
          </Typography>
          <Typography className="home-hero__description">
            Shop the training essentials that keep you moving, from everyday
            equipment to sports nutrition.
          </Typography>
          <Stack className="home-hero__actions" direction="row">
            <Button
              component={Link}
              to="/products"
              className="home-hero__primary-action"
              endIcon={<ArrowForward />}
            >
              Shop products
            </Button>
            <Button
              component={Link}
              to="/products"
              className="home-hero__secondary-action"
              startIcon={<PlayArrow />}
            >
              Explore the catalog
            </Button>
          </Stack>
          <Box
            className="home-hero__metrics"
            aria-label="FitZone catalog highlights"
          >
            <Box>
              <strong>7</strong>
              <span>product categories</span>
            </Box>
            <Box>
              <strong>3</strong>
              <span>nutrition categories</span>
            </Box>
            <Box>
              <strong>3</strong>
              <span>training gear categories</span>
            </Box>
          </Box>
        </Stack>
        <Box className="home-hero__visual">
          <img
            {...heroImagePriority}
            src="/assets/hero-training.webp"
            alt="Athlete training with weights in a modern gym"
          />
          <Box className="home-hero__visual-caption">
            <span>MOVE WITH PURPOSE</span>
            <strong>FITZONE / 01</strong>
          </Box>
        </Box>
      </Container>
      <Box
        className="home-hero__ticker"
        aria-label="FitZone product categories"
      >
        <span>SPORTS NUTRITION</span>
        <span>TRAINING GEAR</span>
        <span>ACTIVEWEAR</span>
        <span>FITZONE</span>
        <span>SPORTS NUTRITION</span>
      </Box>
    </Box>
  );
}
