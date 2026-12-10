export const BreadcrumbsDocs = `
Breadcrumbs is a navigational component that displays a series of linked items.
`

export const BreadcrumbsCode = `
const links = [
  {
    title: 'Home',
    link: 'https://www.staples.com',
    item: '',
    model: ''
  },
  {
    title: 'Paper & Stationery',
    link: 'https://www.staples.com/Paper-Stationery/cat_SC1676',
    item: '',
    model: ''
  },
  {
    title: 'Filler Paper',
    link: 'https://www.staples.com/Filler-Paper/cat_CL161811',
    item: '',
    model: ''
  },
  {
    title: 'Card Stock',
    link: 'https://www.staples.com/Filler-Paper/cat_CL161811',
    item: '',
    model: ''
  },
  {
    title: 'Neenah Bright White Cardstock',
    link: 'https://www.staples.com',
    item: '123456',
    model: '891011BC'
  }, 
]

...

<Breadcrumbs routes={links} />
`
