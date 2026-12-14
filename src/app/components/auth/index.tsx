import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import '../../../css/auth.css';

export type AuthenticationMode = 'login' | 'signup';

interface AuthenticationModalProps {
  open: boolean;
  mode: AuthenticationMode;
  onClose: () => void;
  onModeChange: (mode: AuthenticationMode) => void;
}

export default function AuthenticationModal({
  open,
  mode,
  onClose,
  onModeChange,
}: AuthenticationModalProps) {
  const isSignup = mode === 'signup';

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      aria-labelledby="authentication-title"
      PaperProps={{ className: 'auth-dialog' }}
    >
      <IconButton
        className="auth-dialog__close"
        aria-label={isSignup ? 'Close sign up dialog' : 'Close sign in dialog'}
        onClick={onClose}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent className="auth-dialog__content">
        <Box className="auth-dialog__visual" aria-hidden="true">
          <FitnessCenterIcon className="auth-dialog__mark" />
          <Typography className="auth-dialog__visual-title">FITZONE</Typography>
          <Typography className="auth-dialog__visual-copy">
            Build your routine. Find your gear.
          </Typography>
        </Box>

        <Stack
          component="form"
          className="auth-dialog__form"
          onSubmit={(event) => event.preventDefault()}
        >
          <Typography className="auth-dialog__eyebrow">
            {isSignup ? 'JOIN FITZONE' : 'WELCOME BACK'}
          </Typography>
          <Typography
            component="h1"
            id="authentication-title"
            className="auth-dialog__title"
          >
            {isSignup ? 'Create your account' : 'Sign in to FitZone'}
          </Typography>
          <Typography className="auth-dialog__description">
            {isSignup
              ? 'Create an account to keep your FitZone experience in one place.'
              : 'Sign in to access your profile and member features.'}
          </Typography>

          <TextField
            fullWidth
            required
            autoComplete="username"
            label="Username"
            name="memberNick"
            margin="normal"
          />
          {isSignup && (
            <TextField
              fullWidth
              required
              autoComplete="tel"
              label="Phone number"
              name="memberPhone"
              margin="normal"
            />
          )}
          <TextField
            fullWidth
            required
            autoComplete={isSignup ? 'new-password' : 'current-password'}
            label="Password"
            name="memberPassword"
            type="password"
            margin="normal"
          />

          <Button
            className="auth-dialog__submit"
            type="submit"
            variant="contained"
            disabled
            startIcon={isSignup ? <PersonAddAlt1Icon /> : <LoginIcon />}
          >
            {isSignup ? 'Create account' : 'Sign in'}
          </Button>
          <Typography className="auth-dialog__note">
            Account submission will be available shortly.
          </Typography>
          <Typography className="auth-dialog__switch">
            {isSignup ? 'Already have an account?' : 'New to FitZone?'}{' '}
            <Button
              className="auth-dialog__switch-button"
              onClick={() => onModeChange(isSignup ? 'login' : 'signup')}
            >
              {isSignup ? 'Sign in' : 'Create an account'}
            </Button>
          </Typography>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
