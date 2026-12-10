# Custom ESLint Rules

This directory contains custom ESLint rules specific to this project.

## Rules

### `no-static-image-imports`

**Purpose**: Prevents using statically imported images directly in `img` or `Image` component `src` attributes.

**Why**: To enforce the use of the `ImportedImage` component for handling imported images, which provides better control and consistency.

**Severity**: Error

#### ❌ Incorrect Usage

```jsx
import logo from './logo.png';
import icon from './icon.svg';

// Don't do this - direct usage
<img src={logo} alt="Logo" />
<Image src={logo} alt="Logo" />

// Don't do this - indirect usage through objects
const tileData = [
    {
        icon: icon,  // Imported image in object
    }
];
<Image src={tileData[0].icon} alt="Icon" />
```

#### ✅ Correct Usage

```jsx
import logo from './logo.png';
import icon from './icon.svg';
import ImportedImage from '../common-components/imported-image';

// Use the ImportedImage component instead - direct
<ImportedImage loadedImage={logo} alt="Logo" />

// Use the ImportedImage component - with objects
const tileData = [
    {
        icon: icon,
    }
];
<ImportedImage loadedImage={tileData[0].icon} alt="Icon" />

// String URLs are still allowed
<img src="/images/logo.png" alt="Logo" />
<Image src="https://example.com/image.png" alt="Remote" />
```

## Configuration

The custom rules are configured in `eslint.config.js`:

```javascript
const customRules = require('./eslint-custom-rules');

module.exports = defineConfig([{
    // ... other config
    plugins: {
        // ... other plugins
        custom: customRules,
    },
    rules: {
        // ... other rules
        'custom/no-static-image-imports': 'error',
    },
}]);
```

## Detected Image Extensions

The rule tracks imports of files with these extensions:
- `.png`
- `.jpg` / `.jpeg`
- `.gif`
- `.svg`
- `.webp`
- `.ico`
- `.bmp`

## How It Works

1. The rule tracks all import statements that import image files (based on file extension)
2. It also tracks when imported images are assigned to variables or object properties (like `icon`, `image`, `logo`, etc.)
3. When it encounters an `img` or `Image` component with a `src` attribute
4. It checks if the value is:
   - A variable that was imported as an image
   - A member expression (like `tile.icon`) where the property name matches common image property names
5. If detected, it reports an error

**Tracked property names**: `icon`, `image`, `img`, `src`, `logo`, `banner`, `photo`, `picture`, `thumbnail`, `avatar`

## Disabling the Rule

If you need to disable the rule for a specific line or file:

```jsx
// eslint-disable-next-line custom/no-static-image-imports
<img src={logo} alt="Logo" />

// Or for an entire file:
/* eslint-disable custom/no-static-image-imports */
```

However, consider if there's a valid reason before disabling the rule, as it enforces a project-wide best practice.
