export const SubSearchExample = `
   <SubSearch
    ariaLabel="Search products"
    autoResults={[
      'Paper',
      'Paper & Stationery',
      'Copy paper',
      'Hamermill Bundle',
      'Filler Paper',
      'Copy paper',
      'Hamermill Bundle',
      'Filler Paper'
    ]}
    onSearch={() => {}}
    onSelect={function noRefCheck() {}}
    placeHolder="Placeholder text"
  />
`

export const SubSearchWithObjectArrayExample = `
   <SubSearch
    ariaLabel="Search products"
    autoResults={[
        {
          text: 'Paper',
          id: '1098278'
        },
        {
          text: 'Paper & Stationery',
          id: '9382092'
        },
        {
          text: 'Copy Paper',
          id: '839202'
        },
        {
          text: 'Hamermill Bundle',
          id: '736282'
        },
        {
          text: 'Filler Paper',
          id: '623527'
        },
        {
          text: 'Printers',
          id: '348393'
        },
        {
          text: 'Pencils',
          id: '4230828'
        },
        {
          text: 'Pens',
          id: '723929'
        },
    ]}
    onSearch={() => {}}
    onSelect={function noRefCheck() {}}
    placeHolder="Placeholder text"
  />
`

export const SubSearchWOResults = `
   <SubSearch
    ariaLabel="Search products"
    id="woAutoResults"
    onSearch={() => {}}
    onSelect={function noRefCheck() {}}
    placeHolder="Placeholder text"
  />
`
