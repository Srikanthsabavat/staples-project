export const DropdownDocs = `
The Dropdown component is a component comprised of a button and a list of menu items.
`

export const DropdownCode = `
const list = [
  'Test1',
  'Test2',
  'Test3',
  'Test4',
  'Test5'
]

...

  return (
    <Dropdown {...args}>
      {list}
    </Dropdown>
  )
}
`

export const WithHTMLCode = `
const list2 = [
  {
    value: 'User One',
    text: <DisplayAddress name="User One" street="1 Temple St Framingham MA" />,
    optionHTML: <Address name="User One" street="1 Temple St Framingham MA" />,
  },
  {
    value: 'User Two',
    text: <DisplayAddress name="User Two" street="2 Temple St Framingham MA" />,
    optionHTML: <Address name="User Two" street="2 Temple St Framingham MA" />,
  },
  {
    value: 'User Three',
    text: (
      <DisplayAddress name="User Three" street="3 Temple St Framingham MA" />
    ),
    optionHTML: (
      <Address name="User Three" street="3 Temple St Framingham MA" />
    ),
  },
  {
    value: 'User Four',
    text: (
      <DisplayAddress name="User Four" street="4 Temple St Framingham MA" />
    ),
    optionHTML: <Address name="User Four" street="4 Temple St Framingham MA" />,
  },
  {
    value: 'User Five',
    text: (
      <DisplayAddress name="User Five" street="5 Temple St Framingham MA" />
    ),
    optionHTML: <Address name="User Five" street="5 Temple St Framingham MA" />,
  },
]

...

  return (
    <Dropdown options={list2} optionHasHTML onChange={ConsoleLog} />
  )
}
`

export const customComponentCode = `
const list2 = [
  {
    value: 'User One',
    text: <DisplayAddress name="User One" street="1 Temple St Framingham MA" />,
    optionHTML: <Address name="User One" street="1 Temple St Framingham MA" />,
  },
  {
    value: 'User Two',
    text: <DisplayAddress name="User Two" street="2 Temple St Framingham MA" />,
    optionHTML: <Address name="User Two" street="2 Temple St Framingham MA" />,
  },
  {
    value: 'User Three',
    text: (
      <DisplayAddress name="User Three" street="3 Temple St Framingham MA" />
    ),
    optionHTML: (
      <Address name="User Three" street="3 Temple St Framingham MA" />
    ),
  },
  {
    value: 'User Four',
    text: (
      <DisplayAddress name="User Four" street="4 Temple St Framingham MA" />
    ),
    optionHTML: <Address name="User Four" street="4 Temple St Framingham MA" />,
  },
  {
    value: 'User Five',
    text: (
      <DisplayAddress name="User Five" street="5 Temple St Framingham MA" />
    ),
    optionHTML: <Address name="User Five" street="5 Temple St Framingham MA" />,
  },
]

...

  return (
    <Dropdown options={list2} optionHasHTML onChange={ConsoleLog} />
  )
}
`
export const OptionsDocs = `
List of items that will be displayed in the dropdown menu`

export const DropdownWithDefaultValueCode = `
const dropdownData = [
  {
    text: 'Price High',
    value: 'ph',
  },
  {
    text: 'Price Low',
    value: 'pl',
  },
  {
    text: 'Ratings',
    value: 'rat',
  },
  {
    text: 'Last Ordered Data',
    value: 'lod',
  },
]
 

return (
  <Dropdown
  label="Sort By"
  defaultValue="rat"
  options={dropdownData}
  onChange={ConsoleLog}
/>
)
`

export const isSortDropDownExamplewithContainerAndIconsAndLabelCode = `
import AccountingIcon from 'staples-ui/dist/icons/accounting'

const SortByText = ({ name, listIcon }) => (
  <span>
  <span>{listIcon ? <AccountingIcon size={16} /> : ''}</span>
  <div
    style={{
      paddingLeft: '3px',
      textIndent: '-3px',
      display: 'inline-block'
    }}
  >
    {name}
  </div>
  </span>
)

const sortByList = [
  {
    value: 'ph',
    text: <SortByText name="Price High" listIcon />,
    optionHTML: <SortByText name="Price High" listIcon />,
  },
  {
    value: 'pl',
    text: <SortByText name="Price Low" listIcon />,
    optionHTML: <SortByText name="Price Low" listIcon />,
  },
  {
    value: 'rat',
    text: <SortByText name="Ratings" listIcon />,
    optionHTML: <SortByText name="Ratings" listIcon />,
  },
  {
    value: 'lod',
    text: <SortByText name="Last Ordered Data" listIcon />,
    optionHTML: <SortByText name="Last Ordered Data" listIcon />,
  },
]

return(
  <Dropdown
    label="Sort By"
    options={sortByList}
    defaultValue="pl"
    issortDropdown
    onChange={ConsoleLog}
  />
)
`

export const isSortDropDownExamplewithContainerAndNoListIconsAndNoLabelCode = `
import AccountingIcon from 'staples-ui/dist/icons/accounting'

const SortByText = ({ name, listIcon }) => (
  <span>
    <span>{listIcon ? <AccountingIcon size={16} /> : ''}</span>
    <div
      style={{
        paddingLeft: '3px',
        textIndent: '-3px',
        display: 'inline-block'
      }}
    >
      {name}
    </div>
  </span>
)

const sortByList2 = [
  {
    value: 'ph',
    text: <SortByText name="Price High" listIcon={false} />,
    optionHTML: <SortByText name="Price High" listIcon={false} />,
  },
  {
    value: 'pl',
    text: <SortByText name="Price Low" listIcon={false} />,
    optionHTML: <SortByText name="Price Low" listIcon={false} />,
  },
  {
    value: 'rat',
    text: <SortByText name="Ratings" listIcon={false} />,
    optionHTML: <SortByText name="Ratings" listIcon={false} />,
  },
]

  return(
    <Dropdown
    options={sortByList2}
    defaultValue="pl"
    issortDropdown
    onChange={ConsoleLog}
  />
  )
`

export const isSortDropDownExamplewithContainerAndWithoutIconsAndLabelCode = `
import AccountingIcon from 'staples-ui/dist/icons/accounting'

const SortByText = ({ name, listIcon }) => (
  <span>
    <span>{listIcon ? <AccountingIcon size={16} /> : ''}</span>
    <div
      style={{
        paddingLeft: '3px',
        textIndent: '-3px',
        display: 'inline-block'
      }}
    >
      {name}
    </div>
  </span>
)

const sortByList2 = [
  {
    value: 'ph',
    text: <SortByText name="Price High" listIcon={false} />,
    optionHTML: <SortByText name="Price High" listIcon={false} />,
  },
  {
    value: 'pl',
    text: <SortByText name="Price Low" listIcon={false} />,
    optionHTML: <SortByText name="Price Low" listIcon={false} />,
  },
  {
    value: 'rat',
    text: <SortByText name="Ratings" listIcon={false} />,
    optionHTML: <SortByText name="Ratings" listIcon={false} />,
  },
]
  return(
    <Dropdown
    label="Sort By"
    options={sortByList2}
    defaultValue="ph"
    issortDropdown
    withoutIcons
    onChange={ConsoleLog}
  />
  )
`

export const isSortDropDownExamplewithContainerAndIconsAndNoLabelCode = `
import AccountingIcon from 'staples-ui/dist/icons/accounting'

const SortByText = ({ name, listIcon }) => (
  <span>
  <span>{listIcon ? <AccountingIcon size={16} /> : ''}</span>
    <div
      style={{
        paddingLeft: '3px',
        textIndent: '-3px',
        display: 'inline-block'
      }}
    >
      {name}
    </div>
  </span>
)

const sortByList = [
  {
    value: 'ph',
    text: <SortByText name="Price High" listIcon />,
    optionHTML: <SortByText name="Price High" listIcon />,
  },
  {
    value: 'pl',
    text: <SortByText name="Price Low" listIcon />,
    optionHTML: <SortByText name="Price Low" listIcon />,
  },
  {
    value: 'rat',
    text: <SortByText name="Ratings" listIcon />,
    optionHTML: <SortByText name="Ratings" listIcon />,
  },
  {
    value: 'lod',
    text: <SortByText name="Last Ordered Data" listIcon />,
    optionHTML: <SortByText name="Last Ordered Data" listIcon />,
  },
]
  return(
    <Dropdown
    options={sortByList}
    defaultValue="rat"
    issortDropdown
    onChange={ConsoleLog}
  />
  )
`

export const sortDropdownWithLabelAndIconsCode = `
import AccountingIcon from 'staples-ui/dist/icons/accounting'

const SortByText = ({ name, listIcon }) => (
  <span>
    <span>{listIcon ? <AccountingIcon size={16} /> : ''}</span>
    <div
      style={{
        paddingLeft: '3px',
        textIndent: '-3px',
        display: 'inline-block'
      }}
    >
      {name}
    </div>
  </span>
)

const sortByList = [
  {
    value: 'ph',
    text: <SortByText name="Price High" listIcon />,
    optionHTML: <SortByText name="Price High" listIcon />,
  },
  {
    value: 'pl',
    text: <SortByText name="Price Low" listIcon />,
    optionHTML: <SortByText name="Price Low" listIcon />,
  },
  {
    value: 'rat',
    text: <SortByText name="Ratings" listIcon />,
    optionHTML: <SortByText name="Ratings" listIcon />,
  },
  {
    value: 'lod',
    text: <SortByText name="Last Ordered Data" listIcon />,
    optionHTML: <SortByText name="Last Ordered Data" listIcon />,
  },
]

  return(
    <Dropdown
    label="Sort By"
    inLineLabel
    options={sortByList}
    withoutContainer
    defaultValue="pl"
    issortDropdown
    onChange={ConsoleLog}
  />
  )
`

export const sortDropdownWithoutLabelAndListIconCode = `
import AccountingIcon from 'staples-ui/dist/icons/accounting'

const SortByText = ({ name, listIcon }) => (
  <span>
    <span>{listIcon ? <AccountingIcon size={16} /> : ''}</span>
    <div
      style={{
        paddingLeft: '3px',
        textIndent: '-3px',
        display: 'inline-block'
      }}
    >
      {name}
    </div>
  </span>
)

const sortByList6 = [
  {
    value: 'ph',
    text: <SortByText name="Price High" />,
    optionHTML: <SortByText name="Price High" />,
  },
  {
    value: 'pl',
    text: <SortByText name="Price Low" />,
    optionHTML: <SortByText name="Price Low" />,
  },
  {
    value: 'rat',
    text: <SortByText name="Ratings" />,
    optionHTML: <SortByText name="Ratings" />,
  },
]
 return(
  <Dropdown
  options={sortByList6}
  withoutContainer
  defaultValue="ph"
  issortDropdown
  onChange={ConsoleLog}
/>
 )
`

export const sortDropdownWithLabelAndNoIconsCode = `
import AccountingIcon from 'staples-ui/dist/icons/accounting'

const SortByText = ({ name, listIcon }) => (
  <span>
    <span>{listIcon ? <AccountingIcon size={16} /> : ''}</span>
    <div
      style={{
        paddingLeft: '3px',
        textIndent: '-3px',
        display: 'inline-block'
      }}
    >
      {name}
    </div>
  </span>
)

const sortByList7 = [
  {
    value: 'ph',
    text: <SortByText name="Price High" />,
    optionHTML: <SortByText name="Price High" />,
  },
  {
    value: 'pl',
    text: <SortByText name="Price Low" />,
    optionHTML: <SortByText name="Price Low" />,
  },
  {
    value: 'rat',
    text: <SortByText name="Ratings" />,
    optionHTML: <SortByText name="Ratings" />,
  },
]

  return(
    <Dropdown
    label="Sort By"
    inLineLabel
    defaultValue="rat"
    withoutIcons
    options={sortByList7}
    withoutContainer
    issortDropdown
    onChange={ConsoleLog}
  />
  )
`

export const sortDropdownWithoutIconsAndlabelandCaratRightAllignedCode = `
import AccountingIcon from 'staples-ui/dist/icons/accounting'

const SortByText = ({ name, listIcon }) => (
  <span>
    <span>{listIcon ? <AccountingIcon size={16} /> : ''}</span>
    <div
      style={{
        paddingLeft: '3px',
        textIndent: '-3px',
        display: 'inline-block'
      }}
    >
      {name}
    </div>
  </span>
)

const sortByList8 = [
  {
    value: 'ph',
    text: <SortByText name="Price High" />,
    optionHTML: <SortByText name="Price High" />,
  },
  {
    value: 'pl',
    text: <SortByText name="Price Low" />,
    optionHTML: <SortByText name="Price Low" />,
  },
  {
    value: 'rat',
    text: <SortByText name="Ratings" />,
    optionHTML: <SortByText name="Ratings" />,
  },
]

  return(
    <Dropdown
    label="Sort By"
    inLineLabel
    options={sortByList8}
    withoutContainer
    defaultValue="pl"
    issortDropdown
    withoutIcons
    onChange={ConsoleLog}
  />
  )
`

export const sortDropdownWithoutLabelButHaveIconsCode = `
import AccountingIcon from 'staples-ui/dist/icons/accounting'

const SortByText = ({ name, listIcon }) => (
  <span>
    <span>{listIcon ? <AccountingIcon size={16} /> : ''}</span>
    <div
      style={{
        paddingLeft: '3px',
        textIndent: '-3px',
        display: 'inline-block'
      }}
    >
      {name}
    </div>
  </span>
)

const sortByList = [
  {
    value: 'ph',
    text: <SortByText name="Price High" listIcon />,
    optionHTML: <SortByText name="Price High" listIcon />,
  },
  {
    value: 'pl',
    text: <SortByText name="Price Low" listIcon />,
    optionHTML: <SortByText name="Price Low" listIcon />,
  },
  {
    value: 'rat',
    text: <SortByText name="Ratings" listIcon />,
    optionHTML: <SortByText name="Ratings" listIcon />,
  },
  {
    value: 'lod',
    text: <SortByText name="Last Ordered Data" listIcon />,
    optionHTML: <SortByText name="Last Ordered Data" listIcon />,
  },
]
return(
  <Dropdown
    options={sortByList}
    withoutContainer
    defaultValue="rat"
    issortDropdown
    onChange={ConsoleLog}
  />
)
`
