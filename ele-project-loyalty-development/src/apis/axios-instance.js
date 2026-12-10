import axios from 'axios';

const DEFAULT_TIMEOUT = 20000;

/**
 * Single shared axios client for ele-project-loyalty.
 *
 * Uses axios.create() so timeout and interceptors are scoped to THIS instance
 * instead of mutating the global axios singleton. That matters because the SPA's
 * webpack alias collapses every UI module to one axios copy, so registering
 * interceptors on the global would leak across modules and stack duplicates.
 *
 * Import this everywhere instead of `axios` directly, e.g.:
 *   import client from '<...>/apis/axios-instance';
 *   client.get(url) / client.post(url, data) / client({ url, method, data })
 */
const client = axios.create({
    timeout: DEFAULT_TIMEOUT,
    responseType: 'json'
});

export const getDefaultTimeout = () => DEFAULT_TIMEOUT;

export default client;
