import '@testing-library/jest-dom';

// The Meta capstone seed API (fetchAPI/submitAPI) is normally loaded as a
// bare global via the <script> tag in public/index.html and isn't present
// in jsdom, so we stand in for it here. jsdom's testEnvironment merges
// `global` and `window`, so this is reachable the same way the real
// page-global would be (see src/vendor/courseApi.js for why it's a bare
// identifier lookup rather than `window.fetchAPI`).
//
// CRA's default Jest config sets `resetMocks: true`, which wipes a mock's
// implementation before *every* test — not just its call history — so the
// mocks are (re)created in beforeEach rather than assigned once here.
beforeEach(() => {
  global.fetchAPI = jest.fn(() => ['17:00', '18:00', '19:00', '20:00']);
  global.submitAPI = jest.fn(() => true);
});
