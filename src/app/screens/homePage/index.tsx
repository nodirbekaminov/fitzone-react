import ActiveMembers from './ActiveMembers';
import FitnessEvents from './FitnessEvents';
import NewProducts from './NewProducts';
import PopularProducts from './PopularProducts';
import Promotion from './Promotion';
import Statistics from './Statistics';
import '../../../css/home.css';

export default function HomePage() {
  return (
    <main className="homepage">
      <Statistics />
      <PopularProducts />
      <NewProducts />
      <Promotion />
      <ActiveMembers />
      <FitnessEvents />
    </main>
  );
}
