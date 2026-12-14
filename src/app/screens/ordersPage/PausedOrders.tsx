import TabPanel from '@mui/lab/TabPanel';
import OrderEmptyState from './OrderEmptyState';

export default function PausedOrders() {
  return (
    <TabPanel value="PAUSE" className="orders-page__tab-panel">
      <OrderEmptyState
        title="No paused orders"
        description="Orders with paused status will appear here."
      />
    </TabPanel>
  );
}
