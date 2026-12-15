import { useEffect, useState } from 'react';
import { ArrowBack } from '@mui/icons-material';
import { Alert, Box, Button, Container, Typography } from '@mui/material';
import { Link, useHistory, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { membershipPlans } from '../../../lib/data/memberships';
import {
  clearPendingMembership,
  savePendingMembership,
} from '../../../lib/data/pendingMembership';
import { formatPrice } from '../../../lib/currency';
import { useMembership } from '../../context/useMembership';
import '../../../css/membership-checkout.css';

export default function MembershipCheckoutPage() {
  const history = useHistory();
  const location = useLocation();
  const { member, loading } = useAuth();
  const [saved, setSaved] = useState(false);
  const {
    membership,
    loading: membershipLoading,
    error,
    paying,
    activate,
    refresh,
  } = useMembership(member?._id);
  const planId = new URLSearchParams(location.search).get('plan') || '';
  const plan = membershipPlans.find((candidate) => candidate.id === planId);
  const alreadyActive = membership?.planId === plan?.id;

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
    if (!member || !plan || membershipLoading) return;
    if (alreadyActive) {
      clearPendingMembership(member._id);
      setSaved(false);
      return;
    }
    setSaved(Boolean(savePendingMembership(member._id, plan.id)));
  }, [member, plan, membershipLoading, alreadyActive]);

  const pay = async () => {
    if (!member || !plan || membershipLoading || alreadyActive || paying) return;
    if (await activate(plan.id)) {
      clearPendingMembership(member._id);
      setSaved(false);
    }
  };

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
              <strong>{formatPrice(plan.price)}</strong>
              <span>/ month</span>
            </Typography>
          </Box>

          {membershipLoading ? (
            <Typography role="status">Loading your membership…</Typography>
          ) : membership ? (
            <Alert severity={alreadyActive ? 'success' : 'info'}>
              Your current plan: {membership.planName}. Valid until{' '}
              {new Date(membership.expiresAt).toLocaleDateString('en-US')}.
            </Alert>
          ) : null}
          <Typography className="membership-checkout__test-note">
            Test payment — no money charged.
          </Typography>
          {error && (
            <Alert
              severity="error"
              action={
                <Button color="inherit" onClick={refresh} disabled={paying}>
                  Retry
                </Button>
              }
            >
              {error}
            </Alert>
          )}
          <Button
            className="membership-checkout__pay-button"
            variant="contained"
            disabled={paying || membershipLoading || alreadyActive || Boolean(error)}
            onClick={pay}
            aria-busy={paying}
          >
            {paying
              ? 'Processing test payment…'
              : alreadyActive
                ? 'Plan already active'
                : `Pay ${formatPrice(plan.price)} (test)`}
          </Button>
          {(saved || membership) && (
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
