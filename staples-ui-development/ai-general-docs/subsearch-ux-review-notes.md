# SubSearch UX Review Notes

These notes collect UX-facing follow-up questions for SubSearch/typeahead behavior. They are not implementation decisions.

## Needs UX Feedback

- Should SubSearch show a visible no-results message when a user types text that has no matching `autoResults`?
- If a no-results message is desired, what exact copy should be shown?
- Should the no-results message appear in the popup area, below the field, or use another existing form-feedback pattern?
- Should a no-results message be announced to assistive technology as status text even when no selectable listbox options are available?
- Should SubSearch provide an affordance or copy for adding a new value, or should it remain search-only when no suggestions match?

## Current Accessibility Direction

- Empty result sets should not expose an expanded selectable listbox.
- Selectable suggestions should remain listbox options.
- Non-selectable messages should not be rendered as listbox options unless UX intentionally designs them as actionable choices.
- Keyboard behavior should keep `Enter` for selecting highlighted suggestions or searching typed text, while `Tab` should move focus without selecting.
