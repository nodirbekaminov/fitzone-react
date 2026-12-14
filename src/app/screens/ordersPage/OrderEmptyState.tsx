import { Inventory2Outlined } from '@mui/icons-material';
import { Box, Typography } from '@mui/material';

interface OrderEmptyStateProps {
  title: string;
  description: string;
}

export default function OrderEmptyState(props: OrderEmptyStateProps) {
  const { title, description } = props;

  return (
    <Box className="orders-empty-state" role="status">
      <Inventory2Outlined aria-hidden="true" />
      <Typography component="h2">{title}</Typography>
      <Typography>{description}</Typography>
    </Box>
  );
}
