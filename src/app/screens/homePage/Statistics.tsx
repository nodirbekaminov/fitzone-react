import { Fragment } from 'react';
import { Box, Container, Stack } from '@mui/material';
import Divider from '../../components/divider';

const highlights = [
  { value: '12+', label: 'Weekly classes' },
  { value: '1:1', label: 'Coach support' },
  { value: '3', label: 'Membership plans' },
  { value: '7 days', label: 'A week to train' },
];

export default function Statistics() {
  return (
    <Box
      component="section"
      className="static-frame"
      aria-label="Example FitZone gym highlights"
    >
      <Container maxWidth="lg">
        <Stack className="info" direction="row">
          {highlights.map((highlight, index) => (
            <Fragment key={highlight.label}>
              <Stack className="static-box">
                <Box className="static-num">{highlight.value}</Box>
                <Box className="static-text">{highlight.label}</Box>
              </Stack>
              {index < highlights.length - 1 && (
                <Divider height="64" width="2" bg="#d7b686" />
              )}
            </Fragment>
          ))}
        </Stack>
        <Box className="static-note">
          Example figures — update these with FitZone’s confirmed gym details.
        </Box>
      </Container>
    </Box>
  );
}
