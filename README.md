# Little Lemon — Capstone (Module 1)

A React implementation of the Little Lemon restaurant site, built to match
the `LL.V2` design system and the `LL.V2.FED.C8.M1` Figma file (Home +
Reserve a table).

## Getting started

```bash
npm install
npm start      # runs the dev server at http://localhost:3000
npm test       # runs the unit test suite
npm run build  # production build
```

## Structure

```
src/
  api.js                     # placeholder for the course-provided fetchAPI/submitAPI (seed.js)
  App.js                     # routes
  index.js                   # entry point, BrowserRouter
  styles/
    variables.css            # LL.V2 design tokens (colors, type scale, radius)
    global.css                # reset + base styles
  components/
    NavBar/
    Hero/
    Highlights/
    DishCard/
    OccasionSelector/        # 3-state component (Default / Open / Selected),
                              # mirrors the Figma component set + Smart Animate
    ReservationForm/          # useReducer-based form + validation
    Footer/
    Button/
  pages/
    Home.jsx
    Reservations.jsx
    StubPage.jsx              # placeholder for About/Menu/Order online/Login
```

Component and folder names intentionally match the Figma layer names
(`LL.V2/Mol/Occasion Selector`, `LL.V2.Card`, `LL.V2/Mol/BTNs`, etc.) to keep
the design → code handoff traceable.

## Design tokens

`src/styles/variables.css` mirrors `little-lemon-tokens.json` exactly —
colors, type scale, and the `16px` corner radius all come from the same
source of truth as the Figma Styles (`LL.V2`).

## Known gaps — action items before final submission

- **Images**: `Hero`, `DishCard`, and any other image slots currently render
  a dashed placeholder labeled with the expected filename (e.g.
  `LL_img_main.jpg`). Export the real images from Figma (or the course
  assets) into `src/assets/` and swap the placeholder `<div>` for an
  `<img>` tag.
- **`src/api.js`**: replace with the actual `api.js` (`fetchAPI`/`submitAPI`)
  provided in the Meta capstone instructions — the function signatures
  already match, so no other file needs to change.
- **Occasion options**: currently `Birthday / Anniversary / Casual /
  Business`, matching the latest Figma build. Update the `OPTIONS` array in
  `OccasionSelector.jsx` if the Figma file changes again.
- **Testimonials / About sections**: out of scope for this module per the
  build spec; stubbed as placeholder routes.

## Testing

Unit tests cover the two most state-heavy pieces:
- `OccasionSelector` — open/select/reopen interaction states
- `reservationReducer` — field updates, validation rules, submit success reset
