import { useEffect, useState } from 'react';
import { EmojiEvents } from '@mui/icons-material';
import { Box, Container, Stack, Typography } from '@mui/material';
import MemberService from '../../services/MemberService';
import { getMediaUrl } from '../../../lib/media';
import { Member } from '../../../lib/types/member';

function getInitials(nick: string) {
  const parts = nick.trim().replace(/^@/, '').split(/[.\s_-]+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || 'F';
}

export default function ActiveMembers() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const memberService = new MemberService();

    memberService
      .getTopUsers(controller.signal)
      .then(setMembers)
      .catch(() => {
        if (controller.signal.aborted) return;
        setHasError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  return (
    <Box
      component="section"
      className="active-members"
      aria-labelledby="active-members-title"
    >
      <Container maxWidth="lg">
        <Stack className="active-members__section">
          <Box className="active-members__heading">
            <Typography className="active-members__eyebrow">
              FITZONE COMMUNITY
            </Typography>
            <Typography
              component="h2"
              id="active-members-title"
              className="active-members__title"
            >
              Our active members
            </Typography>
            <Typography className="active-members__description">
              Celebrating members who keep showing up and moving forward.
            </Typography>
          </Box>

          {loading ? (
            <Typography className="active-members__message" role="status">
              Loading FitZone members…
            </Typography>
          ) : hasError ? (
            <Typography className="active-members__message" role="alert">
              FitZone members could not be loaded. Please try again later.
            </Typography>
          ) : members.length === 0 ? (
            <Typography
              className="active-members__message fitzone-empty-state"
              role="status"
            >
              No active FitZone members yet. Check back soon.
            </Typography>
          ) : (
            <Box className="active-members__grid">
              {members.map((member) => {
                const imageUrl = getMediaUrl(member.memberImage);

                return (
                  <Box className="active-member-card" key={member._id}>
                    <Box className="active-member-card__portrait">
                      <Box className="active-member-card__initials" aria-hidden="true">
                        {getInitials(member.memberNick)}
                      </Box>
                      {imageUrl && (
                        <img
                          className="active-member-card__image"
                          src={imageUrl}
                          alt={member.memberNick}
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.style.display = 'none';
                          }}
                        />
                      )}
                    </Box>
                    <Typography component="h3" className="active-member-card__name">
                      {member.memberNick}
                    </Typography>
                    <Typography className="active-member-card__points">
                      <EmojiEvents aria-hidden="true" />
                      {member.memberPoints} points
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          )}
        </Stack>
      </Container>
    </Box>
  );
}
