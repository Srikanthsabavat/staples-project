// This complete icon catalog is Storybook-only. Consumer examples use individual imports.
const iconModules = import.meta.glob('../icons/**/*.js', { eager: true })

export default (modulePath) => {
  const normalizedPath = `../icons/${modulePath.replace(/^\.?\//, '')}`
  return iconModules[normalizedPath] || { default: () => null }
}
