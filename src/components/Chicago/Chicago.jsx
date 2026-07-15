import chefImage from '../../assets/LL_img_chef.jpg';
import './Chicago.css';

export default function Chicago() {
  return (
    <section className="ll-chicago" aria-labelledby="chicago-title">
      <div className="container ll-chicago__inner">
        <div className="ll-chicago__copy">
          <h2 id="chicago-title" className="ll-type-generic">
            Little Lemon
          </h2>
          <p className="ll-type-sub ll-chicago__location">Chicago</p>
          <p className="ll-type-paragraph ll-chicago__text">
            Founded by two Italian brothers, Mario and Adrian, Little Lemon blends traditional
            Mediterranean recipes with local Chicago ingredients. Every dish is prepared with
            family recipes passed down through generations, served in a space designed to feel
            like a second home.
          </p>
        </div>

        <div className="ll-chicago__image">
          <img
            src={chefImage}
            alt="A Little Lemon chef preparing a dish in the kitchen"
            className="ll-chicago__image-el"
          />
        </div>
      </div>
    </section>
  );
}
