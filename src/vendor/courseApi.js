/* eslint-disable no-undef */
/**
 * Bridge to the Meta capstone seed API.
 *
 * public/index.html loads https://raw.githubusercontent.com/courseraap/capstone/main/api.js
 * as a plain <script>. That file declares `fetchAPI` and `submitAPI` with
 * `const`, so — unlike `var` or a function declaration — they are NOT
 * attached to `window`. They only exist as bare identifiers in the page's
 * global lexical scope, which is why this file references them unqualified
 * instead of via `window.fetchAPI`.
 *
 * This file's only job is to re-export those two bare globals under names
 * that won't collide with the wrapped, safer versions in `src/api.js`
 * (which add Date-coercion and are what the rest of the app imports from).
 */
export const rawFetchAPI = (date) => fetchAPI(date);
export const rawSubmitAPI = (formData) => submitAPI(formData);
