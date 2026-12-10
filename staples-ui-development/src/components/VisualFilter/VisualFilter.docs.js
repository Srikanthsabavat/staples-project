export const docs = `
<p style="margin-bottom: 12px;">
  <a
    href="https://www.figma.com/design/LK61JG5owoBkMZIKIWlOEz/StaplesUI-Components-Library?node-id=19-3811&m=dev"
    target="_blank"
    rel="noopener noreferrer"
  >
    🔗 Figma
  </a>
  &nbsp;|&nbsp;
  <a
    href="https://bitbucket.staples.com/projects/EUF/repos/staples-ui/browse/src/components/VisualFilter"
    target="_blank"
    rel="noopener noreferrer"
  >
    📁 Bitbucket
  </a>
</p>

## Example JSON Data Structure
Please refer to the \`.stories.js\` file for integration examples.

---

### ADA Notes:
- If no \`url\` is given, the component behaves as a **button**.
- If a \`url\` is present, it behaves as a **link**.

---

### UX Notes:
- **Bleed Images:** Use a **1:1 ratio** for best fit without cropping.
- **Background Images:** Use a **1:1.75 ratio** for optimal alignment and content preservation.
- If \`retainAspectRatio\` is **enabled**, images may crop to fit the area.
- If \`retainAspectRatio\` is **disabled**, images stretch to fill the space.

---

### Recent Breaking Changes:
- Icons are now **generated internally** rather than passed as children.
- **iconColor** controls the item color scheme. Prefer **icon={AccountIcon}** with a direct icon component; **iconName** remains a deprecated fallback on VisualFilter.Item.
- The \`iconColor\` prop maps to **Staples UI controlled color schemes**.
`

export const code = `
<VisualFilter {...args}>
  {visualFilterData.map((item, index) => (
    <div key={index}>
      <VisualFilter.Item
        label={item.labelText}
        onClickHandler={onClickHandler}
        isSelected={isSelected[index]}
        id={index}
        url={isSelected.url ?? ''}
        mediaType={'icon'}
        iconName={item.iconName}
      >
        {item.src && <img src={item.src} alt={item.label} />}
      </VisualFilter.Item>
    </div>
  ))}
</VisualFilter>
`
