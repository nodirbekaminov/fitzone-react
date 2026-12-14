import ActiveMembers from './ActiveMembers';
import FeaturedCategories from './FeaturedCategories';
import FitnessEvents from './FitnessEvents';
import Hero from './Hero';
import NewProducts from './NewProducts';
import PopularProducts from './PopularProducts';
import Promotion from './Promotion';
import Statistics from './Statistics';
import WhyFitZone from './WhyFitZone';
import '../../../css/home.css';

export default function HomePage() {
  return (
    <main className="homepage">
      <Hero />
      <Statistics />
      <FeaturedCategories />
      <PopularProducts />
      <NewProducts />
      <Promotion />
      <WhyFitZone />
      <ActiveMembers />
      <FitnessEvents />
    </main>
  );
}
