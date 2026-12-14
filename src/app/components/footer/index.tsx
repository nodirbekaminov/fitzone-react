import { FitnessCenter } from '@mui/icons-material';
import { Box, Container, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <Box component="footer" className="site-footer">
      <Container maxWidth="lg">
        <Stack className="site-footer__main" direction="row">
          <Box className="site-footer__brand-column">
            <Link to="/" className="site-brand site-footer__brand">
              <FitnessCenter className="site-brand__icon" aria-hidden="true" />
              <span>FITZONE</span>
              <span className="site-brand__accent">.</span>
            </Link>
            <Typography className="site-footer__description">
              Sports nutrition and training essentials for every stage of your
              fitness journey.
            </Typography>
          </Box>

          <Box className="site-footer__link-column">
            <Typography component="h2" className="site-footer__heading">
              Explore
            </Typography>
            <Stack className="site-footer__links">
              <Link to="/products">All products</Link>
              <Link to="/products">Sports nutrition</Link>
              <Link to="/products">Training equipment</Link>
            </Stack>
          </Box>

          <Box className="site-footer__link-column">
            <Typography component="h2" className="site-footer__heading">
              FitZone
            </Typography>
            <Stack className="site-footer__links">
              <Link to="/about">About us</Link>
              <Link to="/help">Help center</Link>
              <Link to="/contact">Contact</Link>
            </Stack>
          </Box>
        </Stack>

        <Stack className="site-footer__bottom" direction="row">
          <Typography>© {new Date().getFullYear()} FitZone. All rights reserved.</Typography>
          <Link to="/help">Shopping information</Link>
        </Stack>
      </Container>
    </Box>
  );
}
