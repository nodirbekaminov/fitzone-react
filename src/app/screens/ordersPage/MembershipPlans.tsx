import { useEffect, useState } from 'react';
import { ArrowForward, FitnessCenter } from '@mui/icons-material';
import { Alert, Box, Button, Typography } from '@mui/material';
import TabPanel from '@mui/lab/TabPanel';
import { Link } from 'react-router-dom';
import { getPendingMembership } from '../../../lib/data/pendingMembership';
import { membershipPlans } from '../../../lib/data/memberships';
import { Member } from '../../../lib/types/member';
import { formatPrice } from '../../../lib/currency';
import { useMembership } from '../../context/useMembership';

interface MembershipPlansProps {
  member: Member | null;
  authLoading: boolean;
}

export default function MembershipPlans({
  member,
  authLoading,
}: MembershipPlansProps) {
  const [planId, setPlanId] = useState<string | null>(null);
  const { membership, loading, error, refresh } = useMembership(member?._id);

  useEffect(() => {
    setPlanId(member ? getPendingMembership(member._id)?.planId || null : null);
  }, [member]);

  const plan = membershipPlans.find((candidate) => candidate.id === planId);

  return (
    <TabPanel value="MEMBERSHIP" className="orders-page__tab-panel">
      {authLoading || loading ? (
        <Typography role="status">Loading your membership plan…</Typography>
      ) : !member ? (
        <Typography className="orders-account-card__note">
          Sign in to view your membership plan.
        </Typography>
      ) : error ? (
        <Alert
          severity="error"
          action={<Button color="inherit" onClick={refresh}>Retry</Button>}
        >
          {error}
        </Alert>
      ) : membership ? (
        <Box className="membership-order-card">
          <Box className="membership-order-card__header">
            <Box>
              <Typography className="membership-order-card__eyebrow">
                CURRENT MEMBERSHIP
              </Typography>
              <Typography component="h2">
                Your current plan: {membership.planName}
              </Typography>
            </Box>
            <span className="membership-order-card__status">
              ACTIVE · TEST
            </span>
          </Box>
          <Typography className="membership-order-card__price">
            {formatPrice(membership.price)} <span>/ month</span>
          </Typography>
          <Typography className="membership-order-card__note">
            Valid until{' '}
            {new Date(membership.expiresAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}.
          </Typography>
          <Typography className="membership-order-card__note">
            Test payment — no money charged.
          </Typography>
          <Button component={Link} to="/#memberships" endIcon={<ArrowForward />}>
            Change plan
          </Button>
        </Box>
      ) : !plan ? (
        <Box className="membership-order-empty">
          <FitnessCenter aria-hidden="true" />
          <Typography component="h2">No saved membership plan</Typography>
          <Typography>
            Choose a FitZone plan and activate it with a test payment.
          </Typography>
          <Button component={Link} to="/#memberships" endIcon={<ArrowForward />}>
            Browse membership plans
          </Button>
        </Box>
      ) : (
        <Box className="membership-order-card">
          <Box className="membership-order-card__header">
            <Box>
              <Typography className="membership-order-card__eyebrow">
                MEMBERSHIP PLAN
              </Typography>
              <Typography component="h2">{plan.name}</Typography>
            </Box>
            <span className="membership-order-card__status">PAYMENT PENDING</span>
          </Box>
          <Typography>{plan.summary}</Typography>
          <Typography className="membership-order-card__price">
            {formatPrice(plan.price)} <span>/ month</span>
          </Typography>
          <Typography className="membership-order-card__note">
            This plan has not been activated. Complete a test payment to start your membership.
          </Typography>
          <Button
            component={Link}
            to={`/membership-checkout?plan=${encodeURIComponent(plan.id)}`}
            endIcon={<ArrowForward />}
          >
            Review plan
          </Button>
        </Box>
      )}
    </TabPanel>
  );
}
