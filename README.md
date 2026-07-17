# Little Lemon — Front-End Developer Capstone

A React implementation of the Little Lemon restaurant site and table
reservation flow, built to match the `LL.V2` design system and the
`LL.V2.FED.C8.M1` Figma file (Home + Reserve a table).

## Getting started

```bash
npm install
npm start      # runs the dev server at http://localhost:3000
npm test       # runs the unit test suite
npm run build  # production build
```

## Features

- **Home page** — hero, highlights, dish cards, testimonials, footer.
- **Reservations page** (`/reservations`) — table booking form with:
  - Date / time / guests / occasion / special requests fields
  - Live client-side validation (required fields, guest count 1–10);
    Submit is disabled until the form is valid
  - Available times fetched from the Meta capstone seed API and
    recomputed whenever the date changes
  - Inline, accessible error messages (`aria-invalid`, `aria-describedby`,
    `role="alert"`)
- **Confirmed booking page** (`/confirmed`) — shown after a successful
  submission, with a summary of the reservation.

## Structure

```
public/
  index.html                 # loads the Meta capstone seed API script
                              # (courseraap/capstone/api.js)
src/
  api.js                      # fetchAPI/submitAPI wrapper (Date coercion)
  vendor/
    courseApi.js               # bridges the seed script's bare `const`
                                # globals — see comments for why this isn't
                                # `window.fetchAPI`
  App.js                       # app shell
  index.js                     # entry point, BrowserRouter
  styles/
    variables.css              # LL.V2 design tokens (colors, type scale, radius)
    global.css                  # reset + base styles
  components/
    Header/, Nav/, Hero/, Highlights/, DishCard/,
    CustomersSay/, Chicago/, Footer/, Button/
    OccasionSelector/          # 3-state component (Default / Open / Selected),
                                # mirrors the Figma component set + Smart Animate
    ReservationForm/
      ReservationForm.jsx       # controlled form, useReducer-based state
      reservationReducer.js     # values / errors / status + validate()
      availableTimesReducer.js  # initializeTimes() / updateTimes() — wraps
                                 # fetchAPI with the names used across the
                                 # capstone exercises
    Main/                       # <Routes>: /, /reservations, /confirmed,
                                 # /about, /menu, /order-online, /login
  pages/
    Home.jsx
    Reservations.jsx
    ConfirmedBooking.jsx
    StubPage.jsx                 # placeholder for About/Menu/Order online/Login
```

Component and folder names intentionally match the Figma layer names
(`LL.V2/Mol/Occasion Selector`, `LL.V2.Card`, `LL.V2/Mol/BTNs`, etc.) to keep
the design → code handoff traceable.

## Design tokens

`src/styles/variables.css` mirrors `little-lemon-tokens.json` exactly —
colors, type scale, and the `16px` corner radius all come from the same
source of truth as the Figma Styles (`LL.V2`).

## Testing

21 unit tests across 5 suites:
- `OccasionSelector` — open/select/reopen interaction states
- `reservationReducer` — field updates, validation rules, submit success reset
- `availableTimesReducer` — `initializeTimes()` / `updateTimes()` against the
  seed API
- `api` — Date coercion for `fetchAPI`, `submitAPI` pass-through
- `ReservationForm` — static labels, HTML5 attributes, Submit disabled until
  valid, navigation to `/confirmed` on success

Run with `npm test` (uses React Testing Library + Jest, seed API mocked in
`src/setupTests.js`).

## Accessibility

- Semantic landmarks (`<section>`, `<h1>`, skip-to-content link in `App.js`)
- Every form field has a matching `<label htmlFor>`
- Invalid fields get `aria-invalid` + `aria-describedby` pointing at an
  inline `role="alert"` error message
- Submit button carries a descriptive `aria-label`

## Known limitations / next steps

- **Images**: hero/dish-card images are the placeholder set from Module 1;
  swap in final assets before publishing.
- **Occasion options**: currently `Birthday / Anniversary / Casual /
  Business`, matching the latest Figma build.
- **Heuristic evaluation**: see
  `LittleLemon_Reservations_HeuristicEvaluation.xlsx` in the repo root for
  the 10-finding usability review of the reservations flow (Nielsen's 10
  heuristics, severity + ease-to-fix scoring).
