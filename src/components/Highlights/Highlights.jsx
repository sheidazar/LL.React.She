import Button from '../Button/Button';
import DishCard from '../DishCard/DishCard';
import saladImage from '../../assets/LL_img_salad.jpg';
import starterImage from '../../assets/LL_img_starter.jpg';
import specialImage from '../../assets/LL_img_special.jpg';
import './Highlights.css';

const PILLS = ['Lunch', 'Mains', 'Desserts', 'A La Carte', 'Specials'];

const DISHES = [
  {
    name: 'Greek salad',
    price: '12.99',
    description:
      'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese.',
    image: saladImage,
  },
  {
    name: 'Bruschetta',
    price: '7.99',
    description:
      'Our Bruschetta is made from grilled bread that has been smeared with garlic and topped with tomatoes.',
    image: starterImage,
  },
  {
    name: 'Grilled fish',
    price: '18.99',
    description:
      'Fresh catch of the day, grilled with lemon, herbs and a touch of olive oil.',
    image: specialImage,
  },
];

export default function Highlights() {
  return (
    <section className="ll-highlights" aria-labelledby="highlights-title">
      <div className="container">
        <div className="ll-highlights__header">
          <h2 id="highlights-title" className="ll-type-generic">
            This week&rsquo;s specials!
          </h2>
          <Button variant="primary">Online menu</Button>
        </div>

        <ul className="ll-highlights__pills" aria-label="Menu categories">
          {PILLS.map((pill) => (
            <li key={pill} className="ll-type-section-cat ll-highlights__pill">
              {pill}
            </li>
          ))}
        </ul>

        <div className="ll-highlights__grid">
          {DISHES.map((dish) => (
            <DishCard key={dish.name} {...dish} />
          ))}
        </div>
      </div>
    </section>
  );
}
