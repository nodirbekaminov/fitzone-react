import { ArrowForward } from '@mui/icons-material';
import { Box, Button, Container, Typography } from '@mui/material';
import { useHistory, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { membershipPlans } from '../../../lib/data/memberships';
import ActiveMembers from './ActiveMembers';
import FitnessEvents from './FitnessEvents';
import Hero from './Hero';
import NewProducts from './NewProducts';
import PopularProducts from './PopularProducts';
import Promotion from './Promotion';
import Statistics from './Statistics';
import '../../../css/home.css';

export default function HomePage() {
  const history = useHistory();
  const location = useLocation();
  const { member, loading: authLoading } = useAuth();

  const joinMembership = (planId: string) => {
    const search = `?plan=${encodeURIComponent(planId)}`;
    if (member) {
      history.push(`/membership-checkout${search}`);
      return;
    }

    history.push({
      pathname: '/login',
      search,
      state: {
        returnTo: {
          pathname: location.pathname,
          search: location.search,
          hash: location.hash,
        },
        scrollY: window.scrollY,
      },
    });
  };

  return (
    <main className="homepage">
      <Hero />
      <Statistics />
      <PopularProducts />
      <Box component="section" className="membership-plans" id="memberships">
        <Container maxWidth="lg">
          <Box className="membership-plans__heading">
            <Typography className="gym-intro__eyebrow">SIMPLE, FLEXIBLE MEMBERSHIPS</Typography>
            <Typography component="h2" className="gym-intro__title">Choose your way to train</Typography>
            <Typography className="membership-plans__subtitle">Start with the support you need. Change your plan as your routine grows.</Typography>
            <Typography className="membership-plans__note">
              Example plans and prices. FitZone can update these with its confirmed membership options.
            </Typography>
          </Box>
          <Box className="membership-plans__grid">
            {membershipPlans.map((plan) => (
              <article key={plan.name} className={`membership-card${plan.featured ? ' membership-card--featured' : ''}`}>
                {plan.featured && <span className="membership-card__badge">MOST POPULAR</span>}
                <h3>{plan.name}</h3>
                <p className="membership-card__summary">{plan.summary}</p>
                <p className="membership-card__price"><strong>${plan.price}</strong><span>/ month</span></p>
                <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <Button
                  onClick={() => joinMembership(plan.id)}
                  disabled={authLoading}
                  className="membership-card__action"
                  endIcon={<ArrowForward />}
                >
                  {member || authLoading ? 'Choose plan' : 'Join FitZone'}
                </Button>
              </article>
            ))}
          </Box>
        </Container>
      </Box>
      <NewProducts />
      <Promotion />
      <ActiveMembers />
      <FitnessEvents />
    </main>
  );
}
