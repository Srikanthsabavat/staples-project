# Storybook Hook Errors

Use this guide for `Rendered more hooks than during the previous render`, `Rendered fewer hooks than expected`, or hooks being called outside a story/decorator.

## Diagnose First

1. Reproduce the error in Canvas and Docs/Demos, including control and theme changes.
2. Frames such as `useHook`, `hookified`, and `jsxDecorator` suggest inspecting Storybook's preview hooks and source rendering. They do not prove that the exported component has a hook bug.
3. Inspect the story, decorators, and functions they call directly. Hooks must run in a consistent order, outside loops, conditions, and callbacks, and before early returns.
4. Identify whether hooks belong to a React component or a Storybook-managed story/decorator. Use the matching approach below.

## React Demo Components

Prefer a separate React component for stateful examples and complex galleries. Keep React hooks inside it and return a JSX element from the exported story:

```jsx
import React, { useState } from 'react'
import { Button } from '../Button/Button'

const ButtonDemo = (args) => {
  const [count, setCount] = useState(0)

  return (
    <Button {...args} onClick={() => setCount((value) => value + 1)}>
      Clicked {count} times
    </Button>
  )
}

export const Interactive = (args) => <ButtonDemo {...args} />
```

Render `<ButtonDemo {...args} />`; do not call `ButtonDemo(args)` directly. A direct call does not create a React component boundary. `ButtonDemo.bind({})` binds a function but does not create that boundary either.

Storybook's JSX decorator can call the original story function while preparing source snippets. Returning a demo element keeps its rendering and React hooks under React's control. Merely renaming a function to `Demo` does not change its execution.

Repository examples:

* `src/components/Icon/Icon.stories.js`: `AllIconsDemo` owns React state.
* `src/components/Icon/Logo.stories.js`: themed, all-logo, and disabled galleries return separate demo elements, with stable keys for mapped items.

The Logo conversion responded to a `jsxDecorator` hook-order stack. Component tests and lint passed, but browser verification was still outstanding when these notes were written. Treat it as a troubleshooting pattern, not proof of the original cause.

## Storybook Hooks in Story Functions

When state intentionally lives directly in a Storybook story or decorator, use the installed preview API:

```jsx
import React from 'react'
import { useState } from 'storybook/preview-api'
import { Button } from '../Button/Button'

export const Interactive = (args) => {
  const [count, setCount] = useState(0)

  return (
    <Button {...args} onClick={() => setCount((value) => value + 1)}>
      Clicked {count} times
    </Button>
  )
}
```

See `src/components/Modal/Modal.stories.js` for the repository's preview hook import pattern. Use `useArgs` from the same API when interactions need to update Storybook controls instead of only local demo state.

Keep preview hooks in the Storybook-managed story/decorator context. Ordinary React demos and library components should keep hooks imported from `react`. Do not replace component hook imports globally or mix React and Storybook state hooks in one function as a workaround. Neither approach fixes conditional hook calls.

## Verify the Fix

* Preserve story export names, titles, args, and controls unless changing them is part of the task.
* Add stable keys to mapped demo elements. Missing keys are a separate warning, not evidence of the hook-order cause.
* Reload Storybook after changing hook structure to rule out stale hot-reload state.
* Open affected stories in Canvas and Docs/Demos. Change controls, interact with examples, switch themes, and navigate away and back. Check the browser console.
* Run lint on changed files and focused component tests when relevant, following [the test workflow](./test-warning-cleanup.md). A passing component test or Storybook build does not establish that a preview hook error is fixed in the browser.
* If the error persists, inspect shared decorators and custom docs renderers for direct component calls and conditional hooks. Reduce the story to a minimal example before changing shared configuration.
* Report validation limits and update the staged release note under the active Jira ticket.
