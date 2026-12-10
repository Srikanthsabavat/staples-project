// Normalizes axios so both ESM and CJS consumers work.
import * as A from 'axios';
const axios = A.default || A;   // if it's CJS there is no .default
export default axios;
export * from 'axios';