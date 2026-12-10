export const elevationTokenDescription = `
### Integrating box shadows into the StaplesUI design system adds crucial depth and dimension to the interface.This visual cue helps to distinguish elements, creating a clear sense of hierarchy and focus.

Box shadows can effectively elevate interactive components, signaling their clickable nature and improving user affordances. Furthermore, consistent application of box shadows across the system contributes to a polished and professional aesthetic, enhancing the overall user experience and reinforcing the brand's visual language.

Use contextual elevation tokens by role, such as \`elevation_footer\` for sticky bottom footers or \`elevation_bottom_sheet\` for bottom sheets. Use numbered elevation tokens when the design calls for that specific resting or hover depth.

Elevation JavaScript and SCSS tokens currently resolve to raw token values for runtime compatibility with Edge IE mode. CSS custom properties such as \`var(--sui-elevation-03)\` are not the supported integration path yet because IE does not support \`var()\`. Once IE mode support is removed, Staples UI will support CSS custom properties as the primary token output instead of raw resolved values.`
