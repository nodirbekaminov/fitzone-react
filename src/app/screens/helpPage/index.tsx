import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Container,
  Stack,
  Tab,
  Tabs,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Link } from 'react-router-dom';
import { faq } from '../../../lib/data/faq';
import { terms } from '../../../lib/data/terms';
import '../../../css/help.css';

const helpTabs = ['terms', 'faq', 'contact'] as const;
type HelpTab = (typeof helpTabs)[number];

export default function HelpPage() {
  const [activeTab, setActiveTab] = useState<HelpTab>('terms');

  const handleTabChange = (_event: SyntheticEvent, nextTab: HelpTab) => {
    setActiveTab(nextTab);
  };

  return (
    <main className="help-page">
      <Container maxWidth="lg" className="help-page__container">
        <Stack className="help-page__header">
          <Typography className="help-page__eyebrow">FITZONE SUPPORT</Typography>
          <Typography component="h1" className="help-page__title">
            Help center
          </Typography>
          <Typography className="help-page__description">
            Find clear information about the FitZone catalog and member sections.
          </Typography>
        </Stack>

        <Box className="help-page__card">
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            aria-label="Help center sections"
            variant="scrollable"
            scrollButtons="auto"
            className="help-page__tabs"
          >
            <Tab label="Terms" value="terms" id="help-tab-terms" aria-controls="help-panel-terms" />
            <Tab label="FAQ" value="faq" id="help-tab-faq" aria-controls="help-panel-faq" />
            <Tab label="Contact" value="contact" id="help-tab-contact" aria-controls="help-panel-contact" />
          </Tabs>

          <Box
            role="tabpanel"
            id="help-panel-terms"
            aria-labelledby="help-tab-terms"
            className="help-page__panel"
            hidden={activeTab !== 'terms'}
          >
            <Typography component="h2" className="help-page__section-title">
              Catalog information
            </Typography>
            <Box component="ul" className="help-page__terms-list">
              {terms.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </Box>
          </Box>

          <Box
            role="tabpanel"
            id="help-panel-faq"
            aria-labelledby="help-tab-faq"
            className="help-page__panel"
            hidden={activeTab !== 'faq'}
          >
            <Typography component="h2" className="help-page__section-title">
              Frequently asked questions
            </Typography>
            <Stack className="help-page__faq-list">
              {faq.map((item, index) => (
                <Accordion key={item.question} disableGutters className="help-page__faq-item">
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls={`help-faq-answer-${index}`}
                    id={`help-faq-question-${index}`}
                  >
                    <Typography className="help-page__question">{item.question}</Typography>
                  </AccordionSummary>
                  <AccordionDetails id={`help-faq-answer-${index}`}>
                    <Typography className="help-page__answer">{item.answer}</Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Stack>
          </Box>

          <Box
            role="tabpanel"
            id="help-panel-contact"
            aria-labelledby="help-tab-contact"
            className="help-page__panel"
            hidden={activeTab !== 'contact'}
          >
            <Box className="help-page__contact-state">
              <Typography component="h2" className="help-page__section-title">
                Contact options are not available here yet
              </Typography>
              <Typography className="help-page__description">
                This page does not have a direct support channel. For current product details,
                browse the FitZone catalog.
              </Typography>
              <Button component={Link} to="/products" variant="contained" className="help-page__catalog-link">
                Browse products
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </main>
  );
}
