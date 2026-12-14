import TabPanel from '@mui/lab/TabPanel';
import OrderEmptyState from './OrderEmptyState';

export default function ProcessOrders() {
  return (
    <TabPanel value="PROCESS" className="orders-page__tab-panel">
      <OrderEmptyState
        title="No orders in progress"
        description="Orders being processed will appear here."
      />
    </TabPanel>
  );
}
