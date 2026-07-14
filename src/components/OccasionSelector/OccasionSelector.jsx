import { useRef, useState } from 'react';
import './OccasionSelector.css';

/**
 * LL.V2/Mol/Occasion Selector
 *
 * Mirrors the Figma component set (State: Default / Open / Selected).
 * - Default  -> click header  -> Open
 * - Open     -> click a row   -> Selected
 * - Selected -> click header  -> Open
 */
const OPTIONS = [
  { id: 'birthday', label: 'Birthday' },
  { id: 'anniversary', label: 'Anniversary' },
  { id: 'casual', label: 'Casual' },
  { id: 'business', label: 'Business' },
];

export default function OccasionSelector({ value, onChange, name = 'occasion' }) {
  const [state, setState] = useState(value ? 'selected' : 'default');
  const containerRef = useRef(null);

  const selectedOption = OPTIONS.find((o) => o.id === value);

  function handleHeaderClick() {
    setState((prev) => (prev === 'default' || prev === 'selected' ? 'open' : 'default'));
  }

  function handleSelect(option) {
    onChange?.(option.id);
    setState('selected');
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      setState(value ? 'selected' : 'default');
    }
  }

  const headerLabel =
    state === 'selected' && selectedOption ? selectedOption.label : 'Occasion';

  return (
    <div
      className={`ll-occasion ll-occasion--${state}`}
      ref={containerRef}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        className="ll-occasion__header"
        aria-haspopup="listbox"
        aria-expanded={state === 'open'}
        onClick={handleHeaderClick}
      >
        <span className="ll-occasion__icon" aria-hidden="true">
          🎉
        </span>
        <span className="ll-occasion__label">{headerLabel}</span>
        <span className="ll-occasion__chevron" aria-hidden="true">
          ›
        </span>
      </button>

      {state === 'open' && (
        <ul className="ll-occasion__list" role="listbox" aria-label="Select an occasion">
          {OPTIONS.map((option) => (
            <li key={option.id}>
              <button
                type="button"
                role="option"
                aria-selected={option.id === value}
                className="ll-occasion__row"
                onClick={() => handleSelect(option)}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Hidden field so the value participates in native form submission / FormData */}
      <input type="hidden" name={name} value={value ?? ''} readOnly />
    </div>
  );
}
