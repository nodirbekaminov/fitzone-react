import { Box, Container, Stack, Typography } from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import { getMediaUrl } from '../../../lib/media';
import Settings from './Settings';
import '../../../css/userPage.css';

export default function UserPage() {
  const { member, loading } = useAuth();
  const profileImage = getMediaUrl(member?.memberImage);

  return (
    <Box component="main" className="profile-page">
      <Container maxWidth="lg">
        <Stack className="profile-page__header">
          <Typography className="profile-page__eyebrow">
            FITZONE ACCOUNT
          </Typography>
          <Typography component="h1" className="profile-page__title">
            Your profile
          </Typography>
          <Typography className="profile-page__description">
            Keep your FitZone account details up to date.
          </Typography>
        </Stack>

        <Box className="profile-page__layout">
          <Box className="profile-page__settings-card">
            <Typography component="h2" className="profile-page__section-title">
              Personal information
            </Typography>
            <Settings />
          </Box>

          <Box component="aside" className="profile-summary">
            {loading ? (
              <Typography className="profile-summary__message" role="status">
                Loading your profile…
              </Typography>
            ) : member ? (
              <>
                <Box className="profile-summary__image-frame">
                  {profileImage && (
                    <img
                      src={profileImage}
                      alt={member.memberNick}
                      className="profile-summary__image"
                      onError={(event) => {
                        event.currentTarget.style.display = 'none';
                      }}
                    />
                  )}
                  <Box className="profile-summary__image-fallback" aria-hidden="true">
                    {member.memberNick.charAt(0).toUpperCase()}
                  </Box>
                </Box>
                <Typography className="profile-summary__name">
                  {member.memberNick}
                </Typography>
                <Typography className="profile-summary__type">
                  {member.memberType === 'ADMIN' ? 'Administrator' : 'Member'}
                </Typography>
                <Box className="profile-summary__facts">
                  <Box>
                    <span>FitZone points</span>
                    <strong>{member.memberPoints}</strong>
                  </Box>
                  <Box>
                    <span>Phone</span>
                    <strong>{member.memberPhone}</strong>
                  </Box>
                  {member.memberAddress && (
                    <Box>
                      <span>Address</span>
                      <strong>{member.memberAddress}</strong>
                    </Box>
                  )}
                </Box>
                {member.memberDesc && (
                  <Typography className="profile-summary__description">
                    {member.memberDesc}
                  </Typography>
                )}
              </>
            ) : (
              <Typography className="profile-summary__message">
                Sign in to view your FitZone profile.
              </Typography>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
