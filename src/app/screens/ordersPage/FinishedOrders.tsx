import TabPanel from '@mui/lab/TabPanel';
import OrderEmptyState from './OrderEmptyState';

export default function FinishedOrders() {
  return (
    <TabPanel value="FINISH" className="orders-page__tab-panel">
      <OrderEmptyState
        title="No finished orders"
        description="Completed orders will appear here."
      />
    </TabPanel>
  );
}
