import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import type { FormEvent } from 'react';
import { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import { useAuth } from '../../context/AuthContext';
import { Member } from '../../../lib/types/member';
import '../../../css/auth.css';

export type AuthenticationMode = 'login' | 'signup';

interface AuthenticationModalProps {
  open: boolean;
  mode: AuthenticationMode;
  onClose: () => void;
  onSuccess?: (member: Member) => void;
  onModeChange: (mode: AuthenticationMode) => void;
}

export default function AuthenticationModal({
  open,
  mode,
  onClose,
  onSuccess,
  onModeChange,
}: AuthenticationModalProps) {
  const isSignup = mode === 'signup';
  const { login, signup } = useAuth();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;

    setError('');
    setSuccess('');
    setPending(true);
    const formData = new FormData(event.currentTarget);
    const memberNick = String(formData.get('memberNick') || '').trim();
    const memberPassword = String(formData.get('memberPassword') || '');
    const memberPhone = String(formData.get('memberPhone') || '').trim();

    try {
      let authenticatedMember: Member;
      if (isSignup) {
        authenticatedMember = await signup({
          memberNick,
          memberPhone,
          memberPassword,
        });
        setSuccess('Your FitZone account is ready.');
      } else {
        authenticatedMember = await login({ memberNick, memberPassword });
        setSuccess('You are signed in to FitZone.');
      }
      if (onSuccess) onSuccess(authenticatedMember);
      else onClose();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'We could not complete your request. Please try again.'
      );
    } finally {
      setPending(false);
    }
  };

  const handleModeChange = (nextMode: AuthenticationMode) => {
    setError('');
    setSuccess('');
    onModeChange(nextMode);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={() => {
          if (!pending) onClose();
        }}
        fullWidth
        maxWidth="md"
        aria-labelledby="authentication-title"
        PaperProps={{ className: 'auth-dialog' }}
      >
        <IconButton
          className="auth-dialog__close"
          aria-label={
            isSignup ? 'Close sign up dialog' : 'Close sign in dialog'
          }
          onClick={onClose}
          disabled={pending}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent className="auth-dialog__content">
          <Box className="auth-dialog__visual" aria-hidden="true">
            <FitnessCenterIcon className="auth-dialog__mark" />
            <Typography className="auth-dialog__visual-title">
              FITZONE
            </Typography>
            <Typography className="auth-dialog__visual-copy">
              Build your routine. Find your gear.
            </Typography>
          </Box>

          <Stack
            key={mode}
            component="form"
            className="auth-dialog__form"
            onSubmit={handleSubmit}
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
              disabled={pending}
            />
            {isSignup && (
              <TextField
                fullWidth
                required
                autoComplete="tel"
                label="Phone number"
                name="memberPhone"
                margin="normal"
                disabled={pending}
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
              disabled={pending}
            />

            {error && (
              <Alert
                className="auth-dialog__feedback"
                severity="error"
                role="alert"
              >
                {error}
              </Alert>
            )}

            <Button
              className="auth-dialog__submit"
              type="submit"
              variant="contained"
              disabled={pending}
              startIcon={isSignup ? <PersonAddAlt1Icon /> : <LoginIcon />}
            >
              {pending
                ? isSignup
                  ? 'Creating account…'
                  : 'Signing in…'
                : isSignup
                  ? 'Create account'
                  : 'Sign in'}
            </Button>
            <Typography className="auth-dialog__switch">
              {isSignup ? 'Already have an account?' : 'New to FitZone?'}{' '}
              <Button
                className="auth-dialog__switch-button"
                onClick={() => handleModeChange(isSignup ? 'login' : 'signup')}
                disabled={pending}
              >
                {isSignup ? 'Sign in' : 'Create an account'}
              </Button>
            </Typography>
          </Stack>
        </DialogContent>
      </Dialog>
      <Snackbar
        open={Boolean(success)}
        autoHideDuration={4000}
        onClose={() => setSuccess('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setSuccess('')} severity="success" role="status">
          {success}
        </Alert>
      </Snackbar>
    </>
  );
}
