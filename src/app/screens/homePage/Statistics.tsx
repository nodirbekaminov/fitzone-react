import { Fragment } from 'react';
import { Box, Container, Stack } from '@mui/material';
import Divider from '../../components/divider';

const highlights = [
  { value: '7', label: 'Product categories' },
  { value: '3', label: 'Nutrition categories' },
  { value: '3', label: 'Training gear categories' },
  { value: '1', label: 'FitZone shop' },
];

export default function Statistics() {
  return (
    <Box
      component="section"
      className="static-frame"
      aria-label="FitZone at a glance"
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
      </Container>
    </Box>
  );
}
