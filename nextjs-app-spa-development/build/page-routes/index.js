const getPageRoutes = require('./get-page-routes');
const checkRoutes = require('./check-routes');
const createRoutesFile = require('./create-routes-file');
const createPageFiles = require('./create-page-files');
const config = require('config');

const pagesDir = config.get('pagesDirectory');
const routesFilePath = config.get('routesFilePath');
const pagesDirExceptions = config.get('pagesDirectoryExceptions') || [];
const routesPathKey = config.get('routesPathKey');

// Get the page routes from the domain client modules.
// This will read the package.json of each domain client to find the path to the nextjs-routes.js file,
// which contains the route definitions.
// const pageRoutes = getOldPageRoutes();

// This getPageRoutes function reads nextj-app-spa package.json to list the domain client modules,
// and then retrieves the page routes from each of these modules.
// It handles both CommonJS and ESM imports, ensuring compatibility with the latest Next.js standards.

(async () => {
  let pageRoutes;
  try {
    pageRoutes = await getPageRoutes(routesPathKey);
  } catch (err) {
    console.error('getPageRoutes threw:', err);
    process.exit(1);
  }

// Verify that routes don't overlap and have valid import paths.
checkRoutes(pageRoutes, pagesDirExceptions);

// Create a generated routes file for next configuration and routing.
createRoutesFile(pageRoutes, routesFilePath);

// Create the page files for next routing.
createPageFiles(pageRoutes, pagesDir, pagesDirExceptions);

process.exit(0);
})();
