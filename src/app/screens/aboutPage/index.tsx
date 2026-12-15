import {
  FavoriteBorder,
  FitnessCenterOutlined,
  GroupsOutlined,
} from '@mui/icons-material';
import { Box, Button, Container, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import '../../../css/about.css';

const values = [
  {
    icon: <GroupsOutlined aria-hidden="true" />,
    title: 'A place for every level',
    description:
      'We want training to feel welcoming, whether you are just getting started or building on years of experience.',
  },
  {
    icon: <FitnessCenterOutlined aria-hidden="true" />,
    title: 'Coaching with purpose',
    description:
      'Clear guidance and thoughtful programming can help make each workout count.',
  },
  {
    icon: <FavoriteBorder aria-hidden="true" />,
    title: 'Progress at your pace',
    description:
      'Your goals are personal. We support routines that fit your life and help you keep moving forward.',
  },
];

export default function AboutPage() {
  return (
    <Box component="main" className="about-page">
      <Container maxWidth="lg">
        <Box className="about-page__hero">
          <Typography className="about-page__eyebrow">ABOUT FITZONE</Typography>
          <Typography component="h1" className="about-page__title">
            Helping you feel stronger, one session at a time.
          </Typography>
          <Typography className="about-page__intro">
            FitZone is a fitness community built around good coaching, welcoming
            spaces, and routines that last. We help people make training part of
            everyday life, whatever their starting point.
          </Typography>
          <Button
            component={Link}
            to="/#memberships"
            variant="contained"
            className="about-page__action"
            endIcon={<FitnessCenterOutlined />}
          >
            View memberships
          </Button>
        </Box>
        <Box component="section" className="about-page__categories" aria-labelledby="about-categories-title">
          <Box className="about-page__section-heading">
            <Typography className="about-page__eyebrow">WHAT WE BELIEVE</Typography>
            <Typography component="h2" id="about-categories-title">
              A better routine starts with support
            </Typography>
          </Box>
          <Box className="about-page__grid">
            {values.map((value, index) => (
              <Box className="about-page__card" key={value.title}>
                <span className="about-page__card-index">0{index + 1}</span>
                <span className="about-page__card-icon">{value.icon}</span>
                <Typography component="h3">{value.title}</Typography>
                <Typography>{value.description}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
