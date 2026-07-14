import './DishCard.css';

/**
 * LL.V2.Card
 */
export default function DishCard({ name, price, description, imageFile }) {
  return (
    <article className="ll-card">
      <div className="ll-card__image-placeholder" role="img" aria-label={name}>
        <span>{imageFile}</span>
      </div>

      <div className="ll-card__body">
        <div className="ll-card__row">
          <h3 className="ll-type-card-title">{name}</h3>
          <span className="ll-type-highlight ll-card__price">${price}</span>
        </div>

        <p className="ll-type-paragraph ll-card__description">{description}</p>

        <div className="ll-card__footer">
          <span className="ll-card__delivery-icon" aria-hidden="true">
            🚴
          </span>
          <span className="ll-type-paragraph">Delivery</span>
        </div>
      </div>
    </article>
  );
}
