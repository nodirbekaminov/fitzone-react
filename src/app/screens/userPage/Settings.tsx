import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { CloudUpload } from '@mui/icons-material';
import {
  Alert,
  Box,
  Button,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import type { MemberUpdateInput } from '../../services/AuthService';
import { getMediaUrl } from '../../../lib/media';

type EditableFields = Omit<MemberUpdateInput, 'memberImage' | 'memberPassword'>;

const emptyFields: EditableFields = {
  memberNick: '',
  memberPhone: '',
  memberAddress: '',
  memberDesc: '',
};

export default function Settings() {
  const { member, loading, updateMember } = useAuth();
  const [fields, setFields] = useState<EditableFields>(emptyFields);
  const [imageFile, setImageFile] = useState<File | undefined>();
  const [imagePreview, setImagePreview] = useState('');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!member) return;
    setFields({
      memberNick: member.memberNick,
      memberPhone: member.memberPhone,
      memberAddress: member.memberAddress || '',
      memberDesc: member.memberDesc || '',
    });
  }, [member]);

  useEffect(() => {
    if (imageFile) {
      const objectUrl = URL.createObjectURL(imageFile);
      setImagePreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }

    setImagePreview(getMediaUrl(member?.memberImage));
    return undefined;
  }, [imageFile, member?.memberImage]);

  const updateField = (key: keyof EditableFields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    setSuccess(false);
    setError('');
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setError('Choose a JPG or PNG image.');
      event.target.value = '';
      return;
    }

    setImageFile(file);
    setSuccess(false);
    setError('');
  };

  const saveProfile = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setSuccess(false);
    setError('');

    try {
      await updateMember({
        ...fields,
        ...(imageFile ? { memberImage: imageFile } : {}),
      });
      setImageFile(undefined);
      setSuccess(true);
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : 'Your profile could not be saved. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box className="profile-settings__unavailable" role="status">
        Loading your FitZone profile…
      </Box>
    );
  }

  if (!member) {
    return (
      <Box className="profile-settings__unavailable" role="status">
        Sign in to update your FitZone profile.
      </Box>
    );
  }

  return (
    <Box component="form" className="profile-settings" onSubmit={saveProfile}>
      <Stack className="profile-settings__image-row" direction="row">
        {imagePreview ? (
          <img
            className="profile-settings__avatar"
            src={imagePreview}
            alt={`${member.memberNick} profile`}
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <Box className="profile-settings__avatar-fallback" aria-hidden="true">
            {member.memberNick.charAt(0).toUpperCase()}
          </Box>
        )}
        <Stack className="profile-settings__image-copy">
          <Typography className="profile-settings__image-label">
            Profile photo
          </Typography>
          <Typography className="profile-settings__image-note">
            JPG or PNG format.
          </Typography>
          <Button
            className="profile-settings__upload-button"
            component="label"
            startIcon={<CloudUpload />}
          >
            Choose image
            <input
              type="file"
              accept="image/jpeg,image/png"
              hidden
              onChange={handleImageChange}
            />
          </Button>
        </Stack>
      </Stack>

      <Box className="profile-settings__fields">
        <TextField
          fullWidth
          required
          label="Username"
          name="memberNick"
          value={fields.memberNick}
          onChange={(event) => updateField('memberNick', event.target.value)}
        />
        <TextField
          fullWidth
          required
          label="Phone"
          name="memberPhone"
          value={fields.memberPhone}
          onChange={(event) => updateField('memberPhone', event.target.value)}
        />
        <TextField
          fullWidth
          label="Address"
          name="memberAddress"
          value={fields.memberAddress}
          onChange={(event) => updateField('memberAddress', event.target.value)}
        />
        <TextField
          fullWidth
          multiline
          minRows={4}
          label="About you"
          name="memberDesc"
          value={fields.memberDesc}
          onChange={(event) => updateField('memberDesc', event.target.value)}
        />
      </Box>

      {success && (
        <Alert severity="success" role="status">
          Your profile has been updated.
        </Alert>
      )}
      {error && <Alert severity="error">{error}</Alert>}

      <Box className="profile-settings__actions">
        <Button
          className="profile-settings__save-button"
          type="submit"
          variant="contained"
          disabled={saving}
        >
          {saving ? 'Saving…' : 'Save changes'}
        </Button>
      </Box>
    </Box>
  );
}
