import { HelpOutline, ShoppingBagOutlined } from '@mui/icons-material';
import { Box, Button, Container, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import '../../../css/contact.css';

export default function ContactPage() {
  return (
    <Box component="main" className="contact-page">
      <Container maxWidth="md">
        <Box className="contact-page__card">
          <Box className="contact-page__icon" aria-hidden="true">
            <HelpOutline />
          </Box>
          <Typography className="contact-page__eyebrow">CONTACT FITZONE</Typography>
          <Typography component="h1" className="contact-page__title">
            How can we help?
          </Typography>
          <Typography className="contact-page__description">
            Direct support details and a message service are not configured on
            this site yet. You can check the help center for product information
            or browse the current catalog.
          </Typography>
          <Box className="contact-page__actions">
            <Button
              component={Link}
              to="/help"
              variant="outlined"
              startIcon={<HelpOutline />}
              className="contact-page__secondary-action"
            >
              Visit help center
            </Button>
            <Button
              component={Link}
              to="/products"
              variant="contained"
              endIcon={<ShoppingBagOutlined />}
              className="contact-page__primary-action"
            >
              Browse products
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
