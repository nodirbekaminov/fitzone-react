import { ArrowForward, FitnessCenter } from '@mui/icons-material';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { plans } from '../../../lib/data/plans';

export default function FitnessEvents() {
  return (
    <Box
      component="section"
      className="fitness-inspiration"
      aria-labelledby="fitness-inspiration-title"
    >
      <Container maxWidth="lg">
        <Stack className="fitness-inspiration__section">
          <Box className="fitness-inspiration__heading">
            <Typography className="fitness-inspiration__eyebrow">
              FITZONE TRAINING INSPIRATION
            </Typography>
            <Typography
              component="h2"
              id="fitness-inspiration-title"
              className="fitness-inspiration__title"
            >
              Find your next focus.
            </Typography>
            <Typography className="fitness-inspiration__description">
              Explore the FitZone catalog by the way you like to move.
            </Typography>
          </Box>

          <Box className="fitness-inspiration__grid">
            {plans.map((plan, index) => (
              <Box
                component="article"
                className="fitness-inspiration-card"
                key={plan.id}
              >
                <Stack
                  className="fitness-inspiration-card__top"
                  direction="row"
                >
                  <span className="fitness-inspiration-card__number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <FitnessCenter aria-hidden="true" />
                </Stack>
                <Typography className="fitness-inspiration-card__category">
                  {plan.category}
                </Typography>
                <Typography
                  component="h3"
                  className="fitness-inspiration-card__title"
                >
                  {plan.title}
                </Typography>
                <Typography className="fitness-inspiration-card__description">
                  {plan.description}
                </Typography>
                <Button
                  component={Link}
                  to="/products"
                  className="fitness-inspiration-card__link"
                  endIcon={<ArrowForward />}
                >
                  Explore products
                </Button>
              </Box>
            ))}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
