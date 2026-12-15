import { useEffect, useState } from 'react';
import { ArrowForward, FitnessCenter } from '@mui/icons-material';
import { Box, Button, Typography } from '@mui/material';
import TabPanel from '@mui/lab/TabPanel';
import { Link } from 'react-router-dom';
import { getPendingMembership } from '../../../lib/data/pendingMembership';
import { membershipPlans } from '../../../lib/data/memberships';
import { Member } from '../../../lib/types/member';

interface MembershipPlansProps {
  member: Member | null;
  authLoading: boolean;
}

export default function MembershipPlans({
  member,
  authLoading,
}: MembershipPlansProps) {
  const [planId, setPlanId] = useState<string | null>(null);

  useEffect(() => {
    setPlanId(member ? getPendingMembership(member._id)?.planId || null : null);
  }, [member]);

  const plan = membershipPlans.find((candidate) => candidate.id === planId);

  return (
    <TabPanel value="MEMBERSHIP" className="orders-page__tab-panel">
      {authLoading ? (
        <Typography role="status">Loading your membership plan…</Typography>
      ) : !member ? (
        <Typography className="orders-account-card__note">
          Sign in to view membership plans saved for your account in this browser.
        </Typography>
      ) : !plan ? (
        <Box className="membership-order-empty">
          <FitnessCenter aria-hidden="true" />
          <Typography component="h2">No saved membership plan</Typography>
          <Typography>
            Choose a FitZone plan and review it here before payment is available.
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
            ${plan.price} <span>/ month</span>
          </Typography>
          <Typography className="membership-order-card__note">
            This plan is saved in this browser for your account. It is not a paid or active membership.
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
