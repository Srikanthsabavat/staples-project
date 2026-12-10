/* eslint-disable no-console */
const escapeRegExp = require('lodash/escapeRegExp');
const isString = require('lodash/isString');
const isArray = require('lodash/isArray');
const { pathToRegexp } = require('path-to-regexp');
const { infoHeaderLog, successHeaderLog, errorLog } = require('../utils');

module.exports = (routes, pagesDirExceptions) => {
  infoHeaderLog('Validating routes... \n');

  // Find routes that are missing required information.
  const routesMissingKeys = routes.map(({ importPath, name, pattern }) => {
    const importPathIsValid = importPath && isString(importPath);
    const nameIsValid = name && isString(name);
    const patternIsValid = pattern && (
      isString(pattern) || (
        isArray(pattern) && pattern.length > 0 && pattern.every((p) => p && isString(p))
      )
    );

    if (!importPathIsValid || !nameIsValid || !patternIsValid) {
      return {
        importPath,
        name,
        pattern
      };
    }
  }).filter(Boolean);

  if (routesMissingKeys.length > 0) {
    const missingKeysInfo = routesMissingKeys.map(({ importPath, name, pattern }) => {
      const formattedPattern = isArray(pattern) ? pattern.join(', ') : pattern;
      return (
        `- name: ${name ? name : ''}\n  pattern: ${formattedPattern ? formattedPattern : ''}\n  ` +
        `importPath: ${importPath ? importPath : ''}\n`
      );
    }).join('\n');

    errorLog(
      'ERROR: The following routes are missing information! name and importPath must be ' +
      `strings. pattern must be a string or an array of strings.\n\n${missingKeysInfo}`
    );
    process.exit(1);
  }

  // Find routes with equivalent patterns.
  const routesWithDuplicatePatterns = (() => {
    const patternRouteMap = routes.reduce((accum, route) => {
      if (isArray(route.pattern)) {
        route.pattern.forEach((p) => {
          const patternRegexString = pathToRegexp(p).toString();

          if (accum[patternRegexString]) {
            accum[patternRegexString] = [...accum[patternRegexString], route];
          } else {
            accum[patternRegexString] = [route];
          }
        });
      } else {
        const patternRegexString = pathToRegexp(route.pattern).toString();
        if (accum[patternRegexString]) {
          accum[patternRegexString] = [...accum[patternRegexString], route];
        } else {
          accum[patternRegexString] = [route];
        }
      }

      return accum;
    }, {});

    return Object.entries(patternRouteMap).reduce((accum, [pattern, routesWithPattern]) => {
      if (routesWithPattern.length > 1) {
        accum[pattern] = routesWithPattern;
      }

      return accum;
    }, {});
  })();

  if (Object.keys(routesWithDuplicatePatterns).length > 0) {
    const duplicatePatternsInfo = Object.values(routesWithDuplicatePatterns)
      .map((routesWithPattern) => routesWithPattern
        .map(({ importPath, name, pattern }) => {
          const formattedPattern = isArray(pattern) ? pattern.join(', ') : pattern;

          return `- ${name} | ${importPath} | ${formattedPattern}`;
        })
        .join('\n'))
      .join('\n\n');

    errorLog(
      'ERROR: Routes cannot have the same pattern. For instance, "/deals/:bundleId/:dealId" is ' +
      'equivalent to "/deals/:collectionId/:dealId" because both would match the same url. The ' +
      `following is a list of routes with the same pattern.\n\n${duplicatePatternsInfo}\n`
    );
    process.exit(1);
  }

  // Find routes that conflict with the list of exceptions.
  const routesConflictingWithExceptions = (() => {
    const exceptionsWithoutExts = pagesDirExceptions.map((exception) => {
      const splitException = exception.split('.');

      return splitException.length > 1
        ? splitException.slice(0, splitException.length - 1).join('.')
        : splitException[0];
    });

    const exceptionsRegExp = new RegExp(
      `^(${exceptionsWithoutExts.map((exception) => escapeRegExp(exception)).join('|')})$`
    );

    return routes.filter(({ name }) => exceptionsRegExp.test(name));
  })();

  if (routesConflictingWithExceptions.length > 0) {
    const exceptions = pagesDirExceptions.map((exception) => `- ${exception}`).join('\n');
    const conflictingExceptionsInfo = routesConflictingWithExceptions
      .map(({ name, importPath }) => `- ${name}, ${importPath}`)
      .join('\n');

    errorLog(
      `ERROR: Routes cannot be named any of the following:\n${exceptions}\n\nCheck the ` +
      `following routes:\n${conflictingExceptionsInfo}\n`
    );
    process.exit(1);
  }

  // Find duplicate route names.
  const routesWithDuplicateNames = (() => {
    const routeNameMap = routes.reduce((accum, route) => {
      if (accum[route.name]) {
        accum[route.name] = [...accum[route.name], route];
      } else {
        accum[route.name] = [route];
      }

      return accum;
    }, {});

    return Object.entries(routeNameMap).reduce((accum, [name, routesWithName]) => {
      if (routesWithName.length > 1) {
        accum[name] = routesWithName.map(({ importPath }) => importPath);
      }

      return accum;
    }, {});
  })();

  if (Object.keys(routesWithDuplicateNames).length > 0) {
    const routesWithDuplicateNamesInfo =
      Object.entries(routesWithDuplicateNames).map(([name, importPaths]) => {
        const importsInfo = importPaths
          .map((importPath) => `- ${importPath}`)
          .join('\n');

        return `${name}\n${importsInfo}\n`;
      }).join('\n');

    errorLog(
      'ERROR: Found duplicate route names! The following is a list of route names and their ' +
      `conflicting importPaths:\n\n${routesWithDuplicateNamesInfo}`
    );
    process.exit(1);
  }

  successHeaderLog('Routes successfully validated!\n');
};
