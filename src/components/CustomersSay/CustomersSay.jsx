import './CustomersSay.css';

const TESTIMONIALS = [
  {
    name: 'Marge Delgado',
    rating: 5,
    comment: 'Best Mediterranean food in Chicago. The Greek salad alone is worth the visit.',
  },
  {
    name: 'Sam Alwan',
    rating: 5,
    comment: 'Cozy spot, friendly staff, and the bruschetta is unbelievably good.',
  },
  {
    name: 'Lena Ford',
    rating: 4,
    comment: 'Reserved a table for my birthday — the whole evening felt personal and warm.',
  },
  {
    name: 'Theo Marks',
    rating: 5,
    comment: 'The grilled fish special changes every week and it is always fresh.',
  },
];

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export default function CustomersSay() {
  return (
    <section className="ll-testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <h2 id="testimonials-title" className="ll-type-generic ll-testimonials__title">
          Testimonials
        </h2>

        <ul className="ll-testimonials__grid">
          {TESTIMONIALS.map((t) => (
            <li key={t.name} className="ll-testimonial-card">
              <div className="ll-testimonial-card__stars" aria-label={`${t.rating} out of 5 stars`}>
                {'★'.repeat(t.rating)}
                {'☆'.repeat(5 - t.rating)}
              </div>

              <div className="ll-testimonial-card__person">
                <span className="ll-testimonial-card__avatar" aria-hidden="true">
                  {initials(t.name)}
                </span>
                <span className="ll-type-card-title">{t.name}</span>
              </div>

              <p className="ll-type-paragraph ll-testimonial-card__comment">{t.comment}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
