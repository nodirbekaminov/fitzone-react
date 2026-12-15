import { useEffect, useState } from 'react';
import { AccountCircle } from '@mui/icons-material';
import { Box, Container, Stack, Tab, Typography } from '@mui/material';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import { useLocation } from 'react-router-dom';
import PausedOrders from './PausedOrders';
import ProcessOrders from './ProcessOrders';
import FinishedOrders from './FinishedOrders';
import MembershipPlans from './MembershipPlans';
import { useAuth } from '../../context/AuthContext';
import { getMediaUrl } from '../../../lib/media';
import { OrderStatus } from '../../../lib/enums/order.enum';
import '../../../css/order.css';

export default function OrdersPage() {
  const location = useLocation();
  const [value, setValue] = useState(
    () => new URLSearchParams(location.search).get('tab') === 'membership'
      ? 'MEMBERSHIP'
      : 'PAUSE'
  );
  const [refreshKey, setRefreshKey] = useState(0);
  const { member, loading } = useAuth();

  useEffect(() => {
    setValue(
      new URLSearchParams(location.search).get('tab') === 'membership'
        ? 'MEMBERSHIP'
        : 'PAUSE'
    );
  }, [location.key, location.search]);

  const handleOrderUpdated = (nextStatus?: OrderStatus) => {
    setRefreshKey((current) => current + 1);
    if (nextStatus) setValue(nextStatus);
  };

  return (
    <Box component="main" className="orders-page">
      <Container maxWidth="lg">
        <Stack className="orders-page__header">
          <Typography className="orders-page__eyebrow">FITZONE ACCOUNT</Typography>
          <Typography component="h1" className="orders-page__title">
            Your orders
          </Typography>
          <Typography className="orders-page__description">
            Review your orders and saved membership plans.
          </Typography>
        </Stack>

        <Box className="orders-page__layout">
          <Box className="orders-page__main">
            <TabContext value={value}>
              <Box className="orders-page__tab-bar">
                <TabList
                  onChange={(_, nextValue: string) => setValue(nextValue)}
                  aria-label="Order status"
                  variant="scrollable"
                  scrollButtons="auto"
                >
                  <Tab label="Paused" value="PAUSE" />
                  <Tab label="Processing" value="PROCESS" />
                  <Tab label="Finished" value="FINISH" />
                  <Tab label="Membership plans" value="MEMBERSHIP" />
                </TabList>
              </Box>
              <PausedOrders
                refreshKey={refreshKey}
                onOrderUpdated={handleOrderUpdated}
              />
              <ProcessOrders
                refreshKey={refreshKey}
                onOrderUpdated={handleOrderUpdated}
              />
              <FinishedOrders refreshKey={refreshKey} />
              <MembershipPlans member={member} authLoading={loading} />
            </TabContext>
          </Box>

          <Box component="aside" className="orders-account-card">
            <Typography className="orders-account-card__eyebrow">
              ACCOUNT DETAILS
            </Typography>
            {loading ? (
              <Typography className="orders-account-card__note" role="status">
                Loading your account…
              </Typography>
            ) : member ? (
              <>
                <Box className="orders-account-card__member">
                  {getMediaUrl(member.memberImage) ? (
                    <img
                      className="orders-account-card__avatar"
                      src={getMediaUrl(member.memberImage)}
                      alt={member.memberNick}
                    />
                  ) : (
                    <Box className="orders-account-card__avatar-fallback">
                      {member.memberNick.charAt(0).toUpperCase() || <AccountCircle />}
                    </Box>
                  )}
                  <Box>
                    <Typography className="orders-account-card__name">
                      {member.memberNick}
                    </Typography>
                    <Typography className="orders-account-card__role">
                      FitZone member
                    </Typography>
                  </Box>
                </Box>
                <Box className="orders-account-card__fields">
                  {member.memberPhone && (
                    <Box>
                      <span>Phone</span>
                      <strong>{member.memberPhone}</strong>
                    </Box>
                  )}
                  {member.memberAddress && (
                    <Box>
                      <span>Address</span>
                      <strong>{member.memberAddress}</strong>
                    </Box>
                  )}
                  {!member.memberPhone && !member.memberAddress && (
                    <Typography className="orders-account-card__note">
                      No contact details are saved in your profile yet.
                    </Typography>
                  )}
                </Box>
              </>
            ) : (
              <Typography className="orders-account-card__note">
                Sign in to view the account details associated with your orders.
              </Typography>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
