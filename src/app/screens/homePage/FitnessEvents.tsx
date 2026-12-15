import { CalendarMonth, FitnessCenter, Groups } from '@mui/icons-material';
import { Box, Container, Stack, Typography } from '@mui/material';

const events = [
  {
    label: 'WEEKLY CLASS',
    title: 'Strength Foundations',
    description: 'Learn the basics of strength training with a coach-led group.',
    icon: <FitnessCenter aria-hidden="true" />,
  },
  {
    label: 'COMMUNITY SESSION',
    title: 'Move Together',
    description: 'A welcoming full-body workout for every experience level.',
    icon: <Groups aria-hidden="true" />,
  },
  {
    label: 'WEEKLY CLASS',
    title: 'Mobility & Recovery',
    description: 'Build flexibility and make space for recovery in your routine.',
    icon: <CalendarMonth aria-hidden="true" />,
  },
];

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
              FITZONE COMMUNITY
            </Typography>
            <Typography
              component="h2"
              id="fitness-inspiration-title"
              className="fitness-inspiration__title"
            >
              Events & group training
            </Typography>
            <Typography className="fitness-inspiration__description">
              Find a class, meet the community, and make your next session count.
            </Typography>
          </Box>

          <Box className="fitness-inspiration__grid">
            {events.map((event, index) => (
              <Box
                component="article"
                className="fitness-inspiration-card"
                key={event.title}
              >
                <Stack
                  className="fitness-inspiration-card__top"
                  direction="row"
                >
                  <span className="fitness-inspiration-card__number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {event.icon}
                </Stack>
                <Typography className="fitness-inspiration-card__category">
                  {event.label}
                </Typography>
                <Typography
                  component="h3"
                  className="fitness-inspiration-card__title"
                >
                  {event.title}
                </Typography>
                <Typography className="fitness-inspiration-card__description">
                  {event.description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
