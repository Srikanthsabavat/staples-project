/**
 * ESLint rule to prevent using statically imported images directly in img/Image src attributes
 *
 * Instead of:
 *   import logo from './logo.png';
 *   <img src={logo} />
 *
 * Use the ImportedImage component:
 *   import logo from './logo.png';
 *   <ImportedImage loadedImage={logo} alt="Logo" />
 */

module.exports = {
    meta: {
        type: 'problem',
        docs: {
            description: 'Disallow using statically imported images directly in img/Image src attributes',
            category: 'Best Practices',
            recommended: true,
        },
        messages: {
            noStaticImageImport: 'Do not use statically imported images directly in src attribute. Use the ImportedImage component instead.',
        },
        schema: [],
    },

    create(context) {
        // Track imports that look like image files
        const imageImports = new Set();
        // Track variables/properties that hold imported images
        const imageVariables = new Set();

        // Common image file extensions
        const imageExtensions = /\.(png|jpg|jpeg|gif|svg|webp|ico|bmp)$/i;

        /**
         * Check if an expression references an imported image
         */
        function referencesImageImport(node) {
            if (!node) return false;

            if (node.type === 'Identifier') {
                return imageImports.has(node.name) || imageVariables.has(node.name);
            }

            if (node.type === 'MemberExpression') {
                // Check the full member expression chain
                return referencesImageImport(node.object) || referencesImageImport(node.property);
            }

            return false;
        }

        return {
            // Track all import declarations
            ImportDeclaration(node) {
                const importSource = node.source.value;

                // Check if the import is an image file
                if (imageExtensions.test(importSource)) {
                    // Track default imports: import logo from './logo.png'
                    node.specifiers.forEach((specifier) => {
                        if (specifier.type === 'ImportDefaultSpecifier') {
                            imageImports.add(specifier.local.name);
                        }
                    });
                }
            },

            // Track variable declarations that use imported images
            VariableDeclarator(node) {
                if (node.init && referencesImageImport(node.init)) {
                    if (node.id.type === 'Identifier') {
                        imageVariables.add(node.id.name);
                    }
                }
            },

            // Track object properties that use imported images
            Property(node) {
                // Check if the property value is an imported image
                if (node.value && referencesImageImport(node.value)) {
                    // Track property names that commonly hold images
                    if (node.key.type === 'Identifier') {
                        const propName = node.key.name;
                        if (/^(icon|image|img|src|logo|banner|photo|picture|thumbnail|avatar)$/i.test(propName)) {
                            imageVariables.add(`*.${propName}`);
                        }
                    }
                }
            },

            // Check JSX attributes
            JSXAttribute(node) {
                // Only check 'src' attributes
                if (node.name.name !== 'src') {
                    return;
                }

                // Get the parent JSX element
                const jsxElement = node.parent;
                if (!jsxElement || jsxElement.type !== 'JSXOpeningElement') {
                    return;
                }

                // Check if it's an img or Image component
                const elementName = jsxElement.name.name;
                if (elementName !== 'img' && elementName !== 'Image') {
                    return;
                }

                // Check if the src value is a JSXExpressionContainer
                if (node.value && node.value.type === 'JSXExpressionContainer') {
                    const expression = node.value.expression;

                    // Check if it's an identifier (variable)
                    if (expression.type === 'Identifier') {
                        const varName = expression.name;

                        // If this identifier matches an imported image, report an error
                        if (imageImports.has(varName) || imageVariables.has(varName)) {
                            context.report({
                                node: node,
                                messageId: 'noStaticImageImport',
                            });
                        }
                    }

                    // Check for member expressions like obj.image or tile.icon
                    if (expression.type === 'MemberExpression') {
                        // Direct check: obj is an imported image
                        if (expression.object.type === 'Identifier' && imageImports.has(expression.object.name)) {
                            context.report({
                                node: node,
                                messageId: 'noStaticImageImport',
                            });
                        }

                        // Check if accessing a property that we tracked as containing images
                        if (expression.property.type === 'Identifier') {
                            const propName = expression.property.name;
                            if (imageVariables.has(`*.${propName}`)) {
                                context.report({
                                    node: node,
                                    messageId: 'noStaticImageImport',
                                });
                            }
                        }
                    }
                }
            },
        };
    },
};
