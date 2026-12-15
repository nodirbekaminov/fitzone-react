import { useState } from 'react';
import {
  Close,
  FitnessCenter,
  Menu as MenuIcon,
} from '@mui/icons-material';
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import { Link, NavLink, useHistory } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getMediaUrl } from '../../../lib/media';
import Basket from './Basket';

const navigationItems = [
  { label: 'Home', to: '/', exact: true },
  { label: 'Products', to: '/products' },
  { label: 'Orders', to: '/orders' },
  { label: 'About us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navigation() {
  const { member, loading, logout } = useAuth();
  const history = useHistory();
  const [accountAnchor, setAccountAnchor] = useState<HTMLElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const signOut = async () => {
    setAccountAnchor(null);
    try {
      await logout();
      history.push('/');
    } catch {
      // Keep the profile visible when the server could not end the session.
    }
  };

  const links = navigationItems.map((item) => (
    <NavLink
      key={item.to}
      exact={item.exact}
      to={item.to}
      className="site-nav__link"
      activeClassName="site-nav__link--active"
      onClick={() => setMobileOpen(false)}
    >
      {item.label}
    </NavLink>
  ));

  return (
    <AppBar position="sticky" elevation={0} className="site-nav">
      <Container maxWidth="xl">
        <Toolbar disableGutters className="site-nav__toolbar">
          <Link to="/" className="site-brand" aria-label="FitZone home">
            <FitnessCenter className="site-brand__icon" aria-hidden="true" />
            <span>FITZONE</span><span className="site-brand__accent">.</span>
          </Link>

          <Box component="nav" className="site-nav__links" aria-label="Main navigation">
            {links}
          </Box>

          <Stack className="site-nav__actions" direction="row" alignItems="center">
            <Basket />
            {member ? (
              <>
                <IconButton
                  aria-label="Open account menu"
                  aria-haspopup="true"
                  onClick={(event) => setAccountAnchor(event.currentTarget)}
                  className="site-nav__account-button"
                >
                  <Avatar
                    src={getMediaUrl(member.memberImage)}
                    alt={member.memberNick}
                    className="site-nav__avatar"
                  >
                    {member.memberNick.slice(0, 1).toUpperCase()}
                  </Avatar>
                </IconButton>
                <Menu
                  anchorEl={accountAnchor}
                  open={Boolean(accountAnchor)}
                  onClose={() => setAccountAnchor(null)}
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                >
                  <MenuItem component={Link} to="/member-page" onClick={() => setAccountAnchor(null)}>
                    My profile
                  </MenuItem>
                  <MenuItem component={Link} to="/orders" onClick={() => setAccountAnchor(null)}>
                    My orders
                  </MenuItem>
                  <MenuItem component={Link} to="/orders?tab=membership" onClick={() => setAccountAnchor(null)}>
                    My plan
                  </MenuItem>
                  <MenuItem onClick={signOut}>Sign out</MenuItem>
                </Menu>
              </>
            ) : !loading ? (
              <Stack className="site-nav__auth" direction="row">
                <Button component={Link} to={{ pathname: '/login', state: { returnTo: { pathname: '/' } } }} className="site-nav__login">
                  Log in
                </Button>
                <Button component={Link} to={{ pathname: '/signup', state: { returnTo: { pathname: '/' } } }} className="site-nav__signup">
                  Join FitZone
                </Button>
              </Stack>
            ) : null}
            <IconButton
              aria-label="Open navigation menu"
              className="site-nav__mobile-toggle"
              onClick={() => setMobileOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          </Stack>
        </Toolbar>
      </Container>
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{ className: 'site-nav__drawer' }}
      >
        <Stack className="site-nav__drawer-content">
          <Typography className="site-nav__drawer-title">FITZONE</Typography>
          {links}
          {!member && !loading && (
            <>
              <NavLink to="/login" className="site-nav__link" onClick={() => setMobileOpen(false)}>
                Log in
              </NavLink>
              <NavLink to="/signup" className="site-nav__link" onClick={() => setMobileOpen(false)}>
                Join FitZone
              </NavLink>
            </>
          )}
          {member && (
            <>
              <NavLink to="/member-page" className="site-nav__link" onClick={() => setMobileOpen(false)}>
                My profile
              </NavLink>
              <NavLink to="/orders" className="site-nav__link" onClick={() => setMobileOpen(false)}>
                My orders
              </NavLink>
              <NavLink to="/orders?tab=membership" className="site-nav__link" onClick={() => setMobileOpen(false)}>
                My plan
              </NavLink>
              <Button onClick={signOut} className="site-nav__drawer-signout">
                Sign out
              </Button>
            </>
          )}
          <IconButton aria-label="Close navigation" onClick={() => setMobileOpen(false)}>
            <Close />
          </IconButton>
        </Stack>
      </Drawer>
    </AppBar>
  );
}
