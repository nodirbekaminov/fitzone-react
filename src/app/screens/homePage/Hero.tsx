import { ArrowForward } from '@mui/icons-material';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const heroImagePriority = { fetchpriority: 'high' };

export default function Hero() {
  const { member, loading } = useAuth();
  return (
    <Box component="section" className="home-hero">
      <Container maxWidth="xl" className="home-hero__container">
        <Stack className="home-hero__content">
          <Typography className="home-hero__eyebrow">
            TRAIN TOGETHER · GET STRONGER · FEEL BETTER
          </Typography>
          <Typography component="h1" className="home-hero__title">
            Find your
            <br />
            <span>stronger.</span>
          </Typography>
          <Typography className="home-hero__description">
            A welcoming gym, expert coaches, and flexible memberships to help
            you build a routine that lasts.
          </Typography>
          {!member && !loading && (
            <Stack className="home-hero__actions" direction="row">
              <Button
                component={Link}
                to="/signup"
                className="home-hero__primary-action"
                endIcon={<ArrowForward />}
              >
                Explore memberships
              </Button>
            </Stack>
          )}
          <Box
            className="home-hero__metrics"
            aria-label="FitZone gym highlights"
          >
            <Box>
              <strong>12+</strong>
              <span>weekly classes</span>
            </Box>
            <Box>
              <strong>1:1</strong>
              <span>coach support</span>
            </Box>
            <Box>
              <strong>7 days</strong>
              <span>to train each week</span>
            </Box>
          </Box>
        </Stack>
        <Box className="home-hero__visual">
          <img
            {...heroImagePriority}
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85"
            alt="Athletes training together in a modern gym"
          />
          <Box className="home-hero__visual-caption">
            <span>MOVE WITH PURPOSE</span>
            <strong>FITZONE / 01</strong>
          </Box>
        </Box>
      </Container>
      <Box
        className="home-hero__ticker"
        aria-label="FitZone training values"
      >
        <span>COACH-LED CLASSES</span>
        <span>STRENGTH</span>
        <span>COMMUNITY</span>
        <span>FITZONE</span>
        <span>YOUR PACE</span>
      </Box>
    </Box>
  );
}
