import { useEffect, useState } from 'react';
import { ArrowBack, LockOutlined } from '@mui/icons-material';
import { Alert, Box, Button, Container, Typography } from '@mui/material';
import { Link, useHistory, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { membershipPlans } from '../../../lib/data/memberships';
import { savePendingMembership } from '../../../lib/data/pendingMembership';
import '../../../css/membership-checkout.css';

export default function MembershipCheckoutPage() {
  const history = useHistory();
  const location = useLocation();
  const { member, loading } = useAuth();
  const [saved, setSaved] = useState(false);
  const planId = new URLSearchParams(location.search).get('plan') || '';
  const plan = membershipPlans.find((candidate) => candidate.id === planId);

  useEffect(() => {
    if (loading) return;
    if (!plan) {
      history.replace('/#memberships');
      return;
    }
    if (!member) {
      history.replace({
        pathname: '/login',
        search: `?plan=${encodeURIComponent(plan.id)}`,
        state: {
          returnTo: { pathname: '/', search: '', hash: '#memberships' },
          scrollY: 0,
        },
      });
    }
  }, [history, loading, member, plan]);

  useEffect(() => {
    if (!member || !plan) return;
    setSaved(Boolean(savePendingMembership(member._id, plan.id)));
  }, [member, plan]);

  if (!plan || !member) return null;

  return (
    <Box component="main" className="membership-checkout">
      <Container maxWidth="md">
        <Button component={Link} to="/#memberships" startIcon={<ArrowBack />}>
          Back to memberships
        </Button>
        <Box className="membership-checkout__card">
          <Typography className="membership-checkout__eyebrow">
            MEMBERSHIP REVIEW
          </Typography>
          <Typography component="h1">Review your plan</Typography>
          <Typography className="membership-checkout__intro">
            You are signed in as {member.memberNick}. Confirm your selection before continuing.
          </Typography>

          <Box className="membership-checkout__summary">
            <Box>
              <Typography className="membership-checkout__plan-name">
                {plan.name} membership
              </Typography>
              <Typography>{plan.summary}</Typography>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </Box>
            <Typography className="membership-checkout__price">
              <strong>${plan.price}</strong>
              <span>/ month</span>
            </Typography>
          </Box>

          <Alert severity="info" icon={<LockOutlined />}>
            {saved
              ? 'Saved as payment pending in My Orders. Online payment is not set up yet; no payment will be taken.'
              : 'This plan could not be saved in this browser. Online payment is not set up yet; no payment will be taken.'}
          </Alert>
          <Button
            className="membership-checkout__pay-button"
            variant="contained"
            disabled
          >
            Payment is not available yet
          </Button>
          {saved && (
            <Button component={Link} to="/orders?tab=membership" fullWidth>
              View in My Orders
            </Button>
          )}
          <Typography className="membership-checkout__help">
            Need help? <Link to="/contact">Contact FitZone</Link>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
