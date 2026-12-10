/* eslint-disable no-console */
import { Title, Description, Primary, Controls, Stories } from '@storybook/addon-docs/blocks'
import PropTypes from 'prop-types'
import React from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import AccountingIcon from '../../icons/accounting'
import GridIcon from '../../icons/grid'
import NoImageIcon from '../../icons/no-image'
import UnionIcon from '../../icons/union'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { colorNames } from '../../styles/tokens'
import { FlexContainer } from '../FlexContainer/FlexContainer'
import { Dropdown } from './Dropdown'
import { DropdownDocs, DropdownCode, OptionsDocs, WithHTMLCode, customComponentCode, DropdownWithDefaultValueCode } from './Dropdown.docs'

const handleIconClick = (value) => {
  console.log('Icon clicked for option:', value)
  // Callback logic here
}

export default {
  title: 'Components/Forms/Dropdown',
  component: Dropdown,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  argTypes: {
    disabled: {
      table: { category: 'Appearance' },
      description: 'Determines whether a dropdown button is disabled',
    },
    onChange: {
      action: 'dropdown menu item selected',
      table: { category: 'Callbacks' },
      description: 'Fires when an event, item is selected in the dropdown menu. Parameters sent with callback (event, item)',
    },
    onHoverDropdown: {
      action: 'dropdown menu item`s value get when hover on the menu item',
      table: { category: 'Callbacks' },
      description: 'A callback function that fires when the user hovers over an item in the dropdown list. Parameters sent with callback (event, item)',
    },
    defaultValue: {
      table: { category: 'Dynamic Options' },
      description: 'Default value that is displayed in the dropdown button and in the dropdown list on load',
    },
    dropdownHeight: {
      table: { category: 'Dynamic Options' },
      description: 'Height of the dropdown menu when open',
    },
    dropdownDirection: {
      table: { category: 'Dynamic Options' },
      description: 'Position that the dropdown menu will appear when opened. Can be specified either up, down, or auto (auto will calculate up or down based on available space)',
    },
    issortDropdown: {
      table: { category: 'Dynamic Options' },
      description: 'To get the sort dropdown styles and component variant',
    },
    withoutContainer: {
      table: { category: 'Dynamic Options' },
      description: 'To get thesort dropdown or dropdown with no border',
    },
    inLineLabel: {
      table: { category: 'Dynamic Options' },
      description: 'To get the label inline with the dropdown rather than on the top',
    },
    withoutIcons: {
      table: { category: 'Dynamic Options' },
      description: 'To get the sort dropdown with no icon either in the button or menu',
    },
    withEditIcon: {
      table: { category: 'Dynamic Options' },
      description: 'To get the dropdown with edit button in the menu',
    },
    options: {
      table: { category: 'Markup' },
      description: OptionsDocs,
    },
    label: {
      table: { category: 'Appearance' },
      description: 'Optional label that will appear on top of the dropdown button',
    },
    multilineLabel: {
      table: { category: 'Appearance' },
      description: 'Allow Multiline label for Dropdown',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    align: {
      table: { category: 'Appearance' },
      description: 'Align the dropdown content to the left or right side',
    },
    isRequired: {
      table: { category: 'Appearance' },
      description: 'Marks dropdown as required field.',
    },
    errorMsg: {
      table: { category: 'Appearance' },
      description: 'Shows an error message, decorates the component in red to indicate an error.',
    },
    ariaLabel: {
      table: { category: 'ADA' },
      description: 'Aria label for field. Default is empty string.',
    },
    labelBGColor: {
      control: {
        type: 'select',
        options: [...colorNames],
      },
      table: { category: 'Appearance' },
      description: 'Change label background for Label',
    },
    icon: {
      table: { category: 'Appearance' },
      description: 'Direct icon component for a delivery dropdown. The Dropdown controls its size and color.',
    },
    deliveryIcon: {
      table: { category: 'Deprecated' },
      description: 'Deprecated. Use icon with a direct icon component instead.',
    },
    labelFontfamily: {
      table: { category: 'Appearance' },
      description: 'Allows us to change the Font family of the label text',
    },
    labelFontsize: {
      table: { category: 'Appearance' },
      description: 'Allows us to change the Font size of the button  label or value pass value  as a string 10px ',
    },
    placeholder: {
      table: { category: 'Appearance' },
      description: 'Sets the placeholder for the dropdown component',
    },
    dropDownType: {
      table: { category: 'Markup' },
      description: 'Dropdown types like standard, typeAhead, and delivery (ARS)',
    },
    onTypeAheadInputChange: {
      action: 'User types',
      table: { category: 'Callbacks' },
      description: 'Fires when value in type ahead input field changes.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'There are two sizes sm and md of dropdown. Default is md',
    },
    height: {
      table: { category: 'Dynamic Options' },
      description: 'Height of dropdown button. Default height is 46px',
    },
    isDefaultLoad: {
      table: { category: 'Markup' },
      description: 'Default value rendering on load. default value true.',
    },
    width: {
      table: { category: 'Appearance' },
      description: 'Width of the dropdown button, which also defines the dropdown menu width. Default is 230px.',
    },
  },
  decorators: [
    (Story) => (
      <Spacer>
        <Story />
      </Spacer>
    ),
  ],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.dropdown,
    },
    docs: {
      description: {
        component: DropdownDocs,
      },
      source: {
        code: DropdownCode,
      },
      page: () => (
        <>
          <Title />
          <Description />
          <Primary />
          <Controls />
          <Stories
            includePrimary={false}
          />
        </>
      ),
    },
  },
}

const Spacer = styled.div`
  margin: 150px 0;
  display: flex;
  justify-content: center;
`

const Address = ({ name, street }) => (
  <div
    className="quickBuy__address_details"
  >
    <div>
      {name}
    </div>
    <span
      className="quickBuy__address"
    >
      {street}
    </span>
  </div>
)

Address.propTypes = {
  name: PropTypes.string.isRequired,
  street: PropTypes.string.isRequired,
}

const DisplayAddress = ({ name, street }) => (
  <div
    style={{
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    }}
  >
    {name}
    ,
    {street}
  </div>
)

DisplayAddress.propTypes = {
  name: PropTypes.string.isRequired,
  street: PropTypes.string.isRequired,
}

const list = ['Paper', 'Paper & Stationery & Paper & Stationery', 'Copy Paper', 'Hamermill Bundle', 'Filler Paper', 'Printers', 'Pencils', 'Pens', 'Chips', 'Toasters']

const DropDownChangeValue = (e, item) => console.log(item)
const TypeAheadChangeValue = (e, item) => console.log(item)

const DropdownStory = (args) => {
  const { options, ...rest } = args
  return (
    <Dropdown
      id="storybook-dropdown-base"
      {...rest}
      options={options}
      onChange={DropDownChangeValue}
    />
  )
}

export const Base = DropdownStory.bind({})

Base.args = {
  options: list,
}

const deliveryList = ['Every Week', 'Every Month', 'Every 2 Months', 'Every 3 Months', 'Every 4 Months', 'Every Year', 'Every 2 Years', 'Every 3 Years']

const DeliveryDropdownStory = (args) => {
  const { options, ...rest } = args
  return (
    <Dropdown
      id="storybook-dropdown-delivery"
      {...rest}
      options={options}
      onChange={DropDownChangeValue}
      dropDownType="delivery"
      defaultValue="Every Week"
    />
  )
}

export const DeliveryDropdown = DeliveryDropdownStory.bind({})

DeliveryDropdown.args = {
  options: deliveryList,
  label: 'Delivery frequency',
  icon: UnionIcon,
}

const TypeAheadDropdownStory = (args) => {
  const { options, ...rest } = args
  return (
    <Dropdown
      id="storybook-dropdown-typeahead"
      {...rest}
      options={options}
      onChange={DropDownChangeValue}
      onTypeAheadInputChange={TypeAheadChangeValue}
    />
  )
}

export const TypeAheadDropdown = TypeAheadDropdownStory.bind({})
TypeAheadDropdown.args = {
  options: list,
  dropDownType: 'typeAhead',
}

const list2 = [
  {
    value: 'User One',
    text: (
      <DisplayAddress
        name="User One"
        street="1 Temple St Framingham MA"
      />
    ),
    optionHTML: (
      <Address
        name="User One"
        street="1 Temple St Framingham MA"
      />
    ),
    ariaLabel: 'User One, 1 Temple St Framingham MA',
    disabled: true,
  },
  {
    value: 'User Two',
    text: (
      <DisplayAddress
        name="User Two"
        street="2 Temple St Framingham MA"
      />
    ),
    optionHTML: (
      <Address
        name="User Two"
        street="2 Temple St Framingham MA"
      />
    ),
    ariaLabel: 'User Two, 2 Temple St Framingham MA',
    disabled: true,
  },
  {
    value: 'User Three',
    text: (
      <DisplayAddress
        name="User Three"
        street="3 Temple St Framingham MA"
      />
    ),
    optionHTML: (
      <Address
        name="User Three"
        street="3 Temple St Framingham MA"
      />
    ),
    disabled: false,
    ariaLabel: 'User Three, 3 Temple St Framingham MA',
  },
  {
    value: 'User Four',
    text: (
      <DisplayAddress
        name="User Four"
        street="4 Temple St Framingham MA"
      />
    ),
    optionHTML: (
      <Address
        name="User Four"
        street="4 Temple St Framingham MA"
      />
    ),
    ariaLabel: 'User Four, 4 Temple St Framingham MA',
    disabled: false,
  },
  {
    value: 'User Five',
    text: (
      <DisplayAddress
        name="User Five"
        street="5 Temple St Framingham MA"
      />
    ),
    optionHTML: (
      <Address
        name="User Five"
        street="5 Temple St Framingham MA"
      />
    ),
    ariaLabel: 'User Five, 5 Temple St Framingham MA',
  },
]

export const DropdownWithHTML = () => (
  <Dropdown
    id="storybook-dropdown-html"
    options={list2}
    optionHasHTML
    onChange={DropDownChangeValue}
  />
)

DropdownWithHTML.parameters = {
  docs: {
    source: {
      code: WithHTMLCode,
    },
  },
}

// eslint-disable-next-line react/jsx-key
const test = [1, 2, 3, 4, 5].map((item, index) => (
  <DisplayAddress
    key={index + 1}
    name={`User ${item}`}
    street={`${item} Temple St Framingham MA`}
  />
))

export const DropdownWithCustomComponent = () => (
  <Dropdown
    id="storybook-dropdown-custom-component"
    options={test}
    onChange={DropDownChangeValue}
  />
)

DropdownWithCustomComponent.parameters = {
  docs: {
    source: {
      code: customComponentCode,
    },
  },
}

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

export const DropdownWithDefaultValue = () => (
  <Dropdown
    id="storybook-dropdown-default-value"
    label="Sort By"
    defaultValue="rat"
    options={dropdownData}
    onChange={DropDownChangeValue}
  />
)

DropdownWithDefaultValue.parameters = {
  docs: {
    source: {
      code: DropdownWithDefaultValueCode,
    },
  },
}

const SortByText = ({ name, listIcon }) => (
  <span>
    <span>
      {listIcon ? (
        <AccountingIcon
          size={16}
        />
      ) : (
        ''
      )}
    </span>
    <div
      style={{
        paddingLeft: '3px',
        textIndent: '-3px',
        display: 'inline-block',
      }}
    >
      {name}
    </div>
  </span>
)

SortByText.propTypes = {
  name: PropTypes.string.isRequired,
  listIcon: PropTypes.string.isRequired,
}

const sortByList = [
  {
    value: 'ph',
    text: (
      <SortByText
        name="Price High"
        listIcon=""
      />
    ),
    optionHTML: (
      <SortByText
        name="Price High"
        listIcon=""
      />
    ),
    ariaLabel: 'Price High',
  },
  {
    value: 'pl',
    text: (
      <SortByText
        name="Price Low"
        listIcon=""
      />
    ),
    optionHTML: (
      <SortByText
        name="Price Low"
        listIcon=""
      />
    ),
    ariaLabel: 'Price Low',
  },
  {
    value: 'rat',
    text: (
      <SortByText
        name="Ratings"
        listIcon=""
      />
    ),
    optionHTML: (
      <SortByText
        name="Ratings"
        listIcon=""
      />
    ),
    ariaLabel: 'Ratings',
  },
  {
    value: 'lod',
    text: (
      <SortByText
        name="Last Ordered Data"
        listIcon=""
      />
    ),
    optionHTML: (
      <SortByText
        name="Last Ordered Data"
        listIcon=""
      />
    ),
    ariaLabel: 'Last Ordered Data',
  },
]

const viewModeIcons = {
  grid: GridIcon,
  table: NoImageIcon,
}

const ViewModeOption = ({ label, iconName }) => {
  const ViewModeIcon = viewModeIcons[iconName]

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
      }}
    >
      {ViewModeIcon ? <ViewModeIcon
        size={16}
      /> : null}
      <span>
        {label}
      </span>
    </span>
  )
}

ViewModeOption.propTypes = {
  label: PropTypes.string.isRequired,
  iconName: PropTypes.string.isRequired,
}

const viewModeOptions = [
  {
    value: 'grid',
    text: (
      <ViewModeOption
        label="Grid view"
        iconName="grid"
      />
    ),
    optionHTML: (
      <ViewModeOption
        label="Grid view"
        iconName="grid"
      />
    ),
    ariaLabel: 'Grid view',
  },
  {
    value: 'table',
    text: (
      <ViewModeOption
        label="Table view"
        iconName="table"
      />
    ),
    optionHTML: (
      <ViewModeOption
        label="Table view"
        iconName="table"
      />
    ),
    ariaLabel: 'Table view',
  },
]

export const ViewModeIconStory = () => (
  <Dropdown
    id="storybook-dropdown-view-mode-icons"
    withoutIcons={true}
    options={viewModeOptions}
    defaultValue="grid"
    optionHasHTML
    onChange={DropDownChangeValue}
  />
)

/**With Container Sort Dropdown*/
export const isSortDropDownExamplewithContainerAndIconsAndLabel = () => (
  <Dropdown
    id="storybook-dropdown-sort-container-icons-label"
    options={sortByList}
    defaultValue="pl"
    issortDropdown
    onChange={DropDownChangeValue}
  />
)

export const AlignedDropdownsInFlexContainer = () => (
  <FlexContainer
    horizontal="space-between"
  >
    <Dropdown
      id="storybook-dropdown-aligned-left"
      options={sortByList}
      defaultValue="rat"
      issortDropdown
      onDropdownSelect={DropDownChangeValue}
    />
    <Dropdown
      id="storybook-dropdown-aligned-middle"
      label="Sort By"
      inLineLabel
      options={sortByList}
      withoutContainer
      defaultValue="pl"
      issortDropdown
      onDropdownSelect={DropDownChangeValue}
    />
    <Dropdown
      id="storybook-dropdown-aligned-right"
      options={sortByList}
      defaultValue="rat"
      issortDropdown
      onDropdownSelect={DropDownChangeValue}
      align="right"
    />
  </FlexContainer>
)

export const DropdownMultiLineLabelStory = () => (
  <>
    <Dropdown
      id="storybook-dropdown-multiline-label"
      label="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua"
      options={sortByList}
      defaultValue="pl"
      multilineLabel={true}
      issortDropdown
      onChange={DropDownChangeValue}
    />
  </>
)

export const DropdownWithEditIcon = () => (
  <>
    <Dropdown
      id="storybook-dropdown-edit-icon"
      options={list2}
      optionHasHTML
      withEditIcon
      onEditIconClick={handleIconClick}
    />
  </>
)

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.dropdown.id}
/>
