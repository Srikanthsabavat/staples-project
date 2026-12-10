/**
 * Server-side shim for pdfjs-dist
 * 
 * This module is used during server-side rendering to replace pdfjs-dist,
 * which is a client-side only library. This prevents the error:
 * "TypeError: Cannot set properties of undefined (setting 'workerSrc')"
 * 
 * The actual PDF.js functionality will only work on the client-side.
 */

// Export empty objects/functions that match the expected pdfjs-dist API
module.exports = {
  getDocument: () => ({
    promise: Promise.resolve({
      numPages: 0,
      getPage: () => Promise.resolve({}),
    }),
  }),
  GlobalWorkerOptions: {
    workerSrc: '',
  },
  version: 'server-shim',
  build: 'server-shim',
  PDFWorker: class PDFWorker {},
  PDFDataRangeTransport: class PDFDataRangeTransport {},
  LoopbackPort: class LoopbackPort {},
};
