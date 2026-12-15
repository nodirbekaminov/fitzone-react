import { HelpOutline, LocationOnOutlined, MailOutline, PhoneOutlined } from '@mui/icons-material';
import { Box, Container, Typography } from '@mui/material';
import '../../../css/contact.css';

export default function ContactPage() {
  return (
    <Box component="main" className="contact-page">
      <Container maxWidth="lg">
        <Box className="contact-page__heading">
          <Typography className="contact-page__eyebrow">CONTACT FITZONE</Typography>
          <Typography component="h1" className="contact-page__title">We’re here to help.</Typography>
          <Typography className="contact-page__description">Reach our support team with questions about products, orders, or your FitZone account.</Typography>
        </Box>
        <Box className="contact-page__details">
          <Box className="contact-page__card">
            <Typography className="contact-page__eyebrow">CUSTOMER SUPPORT</Typography>
            <a href="mailto:support@example.com"><MailOutline /> support@example.com</a>
            <a href="tel:+12125550100"><PhoneOutlined /> +1 (212) 555-0100</a>
            <Typography className="contact-page__note"><HelpOutline /> Demo contact details — replace with FitZone’s real email and phone number.</Typography>
          </Box>
          <Box className="contact-page__card contact-page__location">
            <Typography className="contact-page__eyebrow"><LocationOnOutlined /> NEW YORK GYM EXAMPLE</Typography>
            <Typography component="h2">Chelsea Piers Fitness</Typography>
            <Typography>60 Chelsea Piers, 20th St, Hudson River Park, New York, NY 10011</Typography>
            <Typography className="contact-page__note">Example gym location for reference. This is not a FitZone location.</Typography>
            <a className="contact-page__map-link" href="https://www.google.com/maps/search/?api=1&query=Chelsea+Piers+Fitness%2C+60+Chelsea+Piers%2C+New+York%2C+NY+10011" target="_blank" rel="noreferrer">Open location in Google Maps</a>
            <iframe title="Map showing Chelsea Piers Fitness in New York" src="https://maps.google.com/maps?q=Chelsea%20Piers%20Fitness%2C%2060%20Chelsea%20Piers%2C%20New%20York%2C%20NY%2010011&t=&z=13&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
