import React, { useState } from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import FacebookIcon from '../../icons/facebook'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { SubSearch } from './SubSearch'
import { SubSearchExample, SubSearchWOResults, SubSearchWithObjectArrayExample } from './SubSearch.docs'

export default {
  title: 'Components/Forms/SubSearch',
  component: SubSearch,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  argTypes: {
    ariaLabel: {
      table: { category: 'ADA' },
      description: 'Aria label for field. Default is empty string.',
    },
    onSelect: {
      table: { category: 'Callbacks' },
      description: 'Callback fires when a result is clicked or a highlighted result is selected with Enter. Parameters sent with callback: (event, item).',
      action: 'onSelect callback function called.',
    },
    onSearch: {
      action: 'onSearch callback clicked',
      table: { category: 'Callbacks' },
      description: 'Callback fires when the search icon is clicked or Enter is pressed without a highlighted result. Parameters sent with callback: (event, searchValue).',
    },

    onClearInput: {
      action: 'onClearInput callback clicked',
      table: { category: 'Callbacks' },
      description: 'Callback fires onClick of close icon. Parameters sent with callback (event, item)',
    },
    handleChange: {
      action: 'value change callback clicked',
      table: { category: 'Callbacks' },
      description: 'Callback fires onchange of text input value. Parameters sent with callback (event, item)',
    },
    maxLength: {
      table: { category: 'Behavior' },
      description: 'Restricts number of charcters allowed to maxLength.',
    },
    resetInput: {
      table: { category: 'Behavior' },
      description: 'To reset the value of a subsearch component',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    inputType: {
      table: { category: 'Behavior' },
      description: 'It accepts text or number, accepts only numeric upon selecting number',
    },
    autoResults: {
      table: { category: 'Appearance' },
      description: 'List of search results to show. This can come in the form of either an array of strings (i.e., ["Paper", "Pens", "Ink"]) or an array of objects ( i.e., [{text: "Paper", id: "748392"}, {text: "Ink", id: "890329"}]) NOTE: if using array of objects, it is required to use text and id as keys.',
    },
    textValue: {
      table: { category: 'Appearance' },
      description: 'Text Value for search input.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    placeHolder: {
      table: { category: 'Appearance' },
      description: 'The placeholder attribute specifies a short hint that describes the expected value of an input field.',
    },
    onFilter: {
      action: 'onFilter callback clicked',
      table: { category: 'Callbacks' },
      description: 'Callback fires when user types and items get filtered. Parameters sent with callback (filteredList)',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'There are two sizes sm and md of subsearch. Default is md',
    },
    showDropdown: {
      table: { category: 'Behavior' },
      description: 'Determines whether the dropdown should be shown when results are filtered. Defaults to true.',
    },
    errorMsg: {
      table: { category: 'Appearance' },
      description: 'errorMsg for SubSearch',
    },
  },
  parameters: {
    backgrounds: {
      default: 'gray',
    },
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.subSearch,
    },
    docs: {
      source: {
        code: SubSearchExample,
      },
    },
  },
  customCSS: {
    table: { category: 'Markup' },
    description: 'To customize the css properties',
  },
}

const StyledContainer = styled.div`
  min-height: 280px;
  min-width: 480px;
`

const results = ['Paper', 'Paper & Stationery', 'Copy Paper', 'Hamermill Bundle', 'Filler Paper', 'Printers', 'Pencils', 'Pens']

const objResultsWithText = [
  {
    text: 'Paper',
    iconLeft: (
      <FacebookIcon
        size={16}
      />
    ),
    iconRight: (
      <FacebookIcon
        size={16}
      />
    ),
    id: '1098278',
    subText: 'in Leagal and Policies Paper',
  },
  {
    text: 'Paper & Stationery',
    id: '9382092',
    subText: 'in Leagal and Policies Stationery',
  },
  {
    text: 'Copy Paper',
    id: '839202',
    subText: 'in Leagal and Policies Copy',
  },
  {
    text: 'Hamermill Bundle',
    id: '736282',
    subText: 'in Leagal and Policies Hamermill',
  },
  {
    text: 'Filler Paper',
    id: '623527',
    subText: 'in Leagal and Policies Filler',
  },
  {
    text: 'Printers',
    id: '348393',

    subText: 'in Leagal and Policies Printers',
  },
  {
    text: 'Pencils',
    id: '4230828',
    subText: 'in Leagal and Policies Pencils',
  },
  {
    text: 'Pens',
    id: '723929',
    subText: 'in Leagal and Policies Pens',
  },
]
const objResults = [
  {
    text: 'Paper',
    id: '1098278',
  },
  {
    text: 'Paper & Stationery',
    id: '9382092',
  },
  {
    text: 'Copy Paper',
    id: '839202',
  },
  {
    text: 'Hamermill Bundle',
    id: '736282',
  },
  {
    text: 'Filler Paper',
    id: '623527',
  },
  {
    text: 'Printers',
    id: '348393',
  },
  {
    text: 'Pencils',
    id: '4230828',
  },
  {
    text: 'Pens',
    id: '723929',
  },
]

const SubSearchStory = (args) => (
  <StyledContainer>
    <SubSearch
      {...args}
      autoResults={results}
      placeHolder="Placeholder text"
    />
  </StyledContainer>
)

export const Base = SubSearchStory.bind({
  maxLength: 20,
  resetInput: false,
  id: 'subSearchInput',
  inputType: 'text',
})

const SubSearchWithObjects = (args) => (
  <StyledContainer>
    <SubSearch
      {...args}
      autoResults={objResults}
      placeHolder="Placeholder text"
    />
  </StyledContainer>
)

export const SubSearchWithObjectArray = SubSearchWithObjects.bind({
  maxLength: 20,
  resetInput: false,
  id: 'subSearchInput',
  inputType: 'text',
})

SubSearchWithObjectArray.parameters = {
  docs: {
    source: {
      code: SubSearchWithObjectArrayExample,
    },
  },
}

const SubSearchWithObjectsWithSubText = (args) => (
  <StyledContainer>
    <SubSearch
      {...args}
      autoResults={objResultsWithText}
      placeHolder="Placeholder text"
    />
  </StyledContainer>
)

export const SubSearchWithObjectArrayWithSubText = SubSearchWithObjectsWithSubText.bind({
  maxLength: 20,
  resetInput: false,
  id: 'subSearchInput',
  inputType: 'text',
})

export const WithOutAutoResults = (args) => (
  <StyledContainer>
    <SubSearch
      id="woAutoResults"
      {...args}
      placeHolder="Placeholder text"
    />
  </StyledContainer>
)
WithOutAutoResults.parameters = {
  docs: {
    source: {
      code: SubSearchWOResults,
    },
  },
}

const SubSearchWithInputValidationDemo = (args) => {
  const [errorMsg, setErrorMsg] = useState('')
  const searchHandler = (e, val) => {
    if (val == '') {
      setErrorMsg('Invalid selection')
    }
  }

  return (
    <StyledContainer>
      <SubSearch
        {...args}
        autoResults={results}
        placeHolder="Placeholder text"
        onSearch={searchHandler}
        errorMsg={errorMsg}
        id="Focus"
      />
    </StyledContainer>
  )
}

export const SubSearchWithInputValidation = (args) => (
  <SubSearchWithInputValidationDemo
    {...args}
  />
)

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.subsearch.id}
/>
