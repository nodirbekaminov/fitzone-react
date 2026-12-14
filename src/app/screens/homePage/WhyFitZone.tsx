import {
  Inventory2Outlined,
  LocalShippingOutlined,
  TuneOutlined,
} from '@mui/icons-material';
import { Box, Container, Typography } from '@mui/material';

const reasons = [
  {
    icon: <Inventory2Outlined aria-hidden="true" />,
    title: 'A focused catalog',
    description:
      'Browse nutrition, equipment, accessories, and activewear together.',
  },
  {
    icon: <TuneOutlined aria-hidden="true" />,
    title: 'Clear product details',
    description:
      'See product descriptions, options, prices, and current stock.',
  },
  {
    icon: <LocalShippingOutlined aria-hidden="true" />,
    title: 'Order tracking',
    description:
      'Review your order history and status from your FitZone account.',
  },
];

export default function WhyFitZone() {
  return (
    <Box component="section" className="why-fitzone" id="about">
      <Container maxWidth="xl">
        <Box className="why-fitzone__intro">
          <Typography className="why-fitzone__eyebrow">WHY FITZONE</Typography>
          <Typography component="h2" className="why-fitzone__title">
            Everything you need to keep your routine moving.
          </Typography>
        </Box>
        <Box className="why-fitzone__grid">
          {reasons.map((reason, index) => (
            <Box className="why-fitzone__item" key={reason.title}>
              <span className="why-fitzone__number">0{index + 1}</span>
              <span className="why-fitzone__icon">{reason.icon}</span>
              <Typography component="h3">{reason.title}</Typography>
              <Typography>{reason.description}</Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
