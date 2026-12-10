export const LinkDocs = `
Link component that should be used for any element that would otherwise use an /<a>/ tag
`

export const LinkCode = `
  <Link href="https://www.staples.com">This is a link</Link>
`

export const LinkFocusCode = `
<>
<Link href="https://www.staples.com/" ref={storyRef}>
  This is a link
</Link>
<Button onClickHandler={() => storyRef.current.focus()}>
  Focus on link
</Button>
</>
`
