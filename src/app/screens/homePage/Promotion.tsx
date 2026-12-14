import { ArrowForward } from '@mui/icons-material';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export default function Promotion() {
  return (
    <Box
      component="section"
      className="fitzone-promotion"
      aria-labelledby="fitzone-promotion-title"
    >
      <Container maxWidth="lg">
        <Stack className="fitzone-promotion__content">
          <Box className="fitzone-promotion__copy">
            <Typography className="fitzone-promotion__eyebrow">
              MADE FOR YOUR NEXT SET
            </Typography>
            <Typography
              component="h2"
              id="fitzone-promotion-title"
              className="fitzone-promotion__title"
            >
              Gear up for your next personal best.
            </Typography>
            <Typography className="fitzone-promotion__description">
              Find sports nutrition and training gear to support every workout.
            </Typography>
            <Button
              component={Link}
              to="/products"
              className="fitzone-promotion__button"
              endIcon={<ArrowForward />}
            >
              Shop sports products
            </Button>
          </Box>
          <Box className="fitzone-promotion__mark" aria-hidden="true">
            FITZONE
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
