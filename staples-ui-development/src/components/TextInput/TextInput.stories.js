import React, { useState, useRef } from 'react'
import styled from 'styled-components'
import InformationCircleIcon from '../../icons/information-circle'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { colorNames } from '../../styles/tokens'
import { Button } from '../Button/Button'
import { Row, Column } from '../Grid/Grid'
import { Tooltip } from '../Tooltip/Tooltip'
import { TextInput } from './TextInput'
import { TextInputCode, TextInputDocs, TextInputNoOverlapingOnIconCode, TextInputFocusProgramaticallyCode, TextInputCustomRegexSupportCode, TextInputWithDecimalValueCode, TextInputWithMaskCode } from './TextInput.docs'

export default {
  title: 'Components/Forms/TextInput',
  component: TextInput,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.textInput,
    },
    controls: {
      exclude: ['onSearch', 'searchClickHandler'],
    },
    docs: {
      description: {
        component: TextInputDocs,
      },
      source: {
        code: TextInputCode,
      },
    },
  },
  args: {
    disabled: false,
    label: 'Input Field',
    multilineLabel: false,
    placeholder: 'input field here',
    showCloseBtn: true,
    value: '',
    type: 'text',
    maxLength: null,
    errorMsg: '',
    isRequired: false,
    name: '',
    noSpaces: false,
    charLimit: null,
    hint: null,
    callbackFnOnEdit: null,
    convertToUppercase: false,
    showEdit: true,
    multiple: false,
    isDecimal: false,
  },
  argTypes: {
    isDecimal: {
      table: { category: 'Appearance' },
      description: 'isDecimal is a boolean prop for few fields type like number if you are passing isDecimal true then you can able to type decimal value if false then decimal will be replace with next value',
    },
    disabled: {
      table: { category: 'Appearance' },
      description: 'disabled state of the TextInput',
    },
    label: {
      table: { category: 'Appearance' },
      description: 'label for TextInput',
    },
    multilineLabel: {
      table: { category: 'Appearance' },
      description: 'Allow Multiline label for TextInput',
    },
    placeholder: {
      table: { category: 'Appearance' },
      description: 'placeholder for TextInput',
    },
    showCloseBtn: {
      table: { category: 'Appearance' },
      description: 'showCloseBtn props true. close icon will appear',
    },
    showEdit: {
      table: { category: 'Appearance' },
      description: 'showEdit props true. edit icon will appear',
    },
    value: {
      table: { category: 'Appearance' },
      description: 'value for TextInput',
    },
    type: {
      table: { category: 'Appearance' },
      description: 'value for TextInput, it can be text, number, password. If type is password then eye icon will appear',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'There are two sizes sm and md of textinput. Default is md',
    },
    roundedValue: {
      table: { category: 'Appearance' },
      description: 'Decimal value gets updated to their nearest integer number. Default is false',
    },
    typeRegex: {
      table: { category: 'Appearance' },
      description: 'A regular expression for input validation.',
    },
    maxLength: {
      table: { category: 'State Control' },
      description: 'maxLength for TextInput',
    },
    minLength: {
      table: { category: 'State Control' },
      description: 'Minum length for TextInput',
    },
    errorMsg: {
      table: { category: 'Appearance' },
      description: 'errorMsg for TextInput',
    },
    isRequired: {
      table: { category: 'Appearance' },
      description: 'isRequired for TextInput',
    },
    name: {
      table: { category: 'Appearance' },
      description: 'name for TextInput',
    },
    labelBGColor: {
      control: {
        type: 'select',
        options: [...colorNames],
      },
      table: { category: 'Appearance' },
      description: 'Change label background for Label',
    },
    noSpaces: {
      table: { category: 'Appearance' },
      description: 'if noSpaces for TextInput, it will trim the value',
    },
    convertToUppercase: {
      table: { category: 'Appearance' },
      description: 'it will convert text into uppercase',
    },
    charLimit: {
      table: { category: 'Appearance' },
      description: '(Object) Help text to show maximum characters allowed in the field, update the leftover characters as user typles.',
    },
    hint: {
      table: { category: 'Appearance' },
      description: 'Hint text to display below the field',
    },
    clearInput: {
      action: 'clearInput callback clicked',
      table: { category: 'Callbacks' },
      description: 'Callback fires onClick of close icon. Parameters sent with callback (event, item)',
    },
    onBlur: {
      action: 'onBlur callback',
      table: { category: 'Callbacks' },
      description: 'callback fires onBlur. Parameters sent with callback (this, event, value).',
    },
    keyDownHandler: {
      action: 'keyDown handler called',
      table: { category: 'Callbacks' },
      description: 'callback function on keyDown of TextInput',
    },
    callbackFnOnEdit: {
      table: { category: 'Callbacks' },
      description: 'callback function for edit link',
      action: 'callback fires on edit link. Parameters send with callback(inputRef)',
    },
    onFocus: {
      action: 'callback function on focus',
      table: { category: 'Callbacks' },
      description: 'callback fires it calls only focus method',
    },
    onChange: {
      action: 'callback function on change',
      table: { category: 'Callbacks' },
      description: 'callback fires onChange method',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    ariaLabel: {
      table: { category: 'ADA' },
      description: 'Aria label for field. Default is empty string.',
    },
    onSelect: {
      table: { category: 'Callbacks' },
      description: 'Callback fires when a list item is clicked or a highlighted typeahead option is selected with Enter. Parameters sent with callback: (event, item).',
      action: 'onSelect callback function called.',
    },
    onDelete: {
      table: { category: 'Callbacks' },
      description: 'Callback fires when deleting the piles in multiselect. Parameters sent with callback (item) on click, (event, item).',
      action: 'onDelete callback function called.',
    },
    resetInput: {
      table: { category: 'Behavior' },
      description: 'To reset the value of a subsearch component',
    },
    textInputType: {
      table: { category: 'Markup' },
      description: 'textInputType are two types standard and typeAhead. Default is typeAhead',
    },
    options: {
      table: { category: 'Appearance' },
      description: 'List of search results to show. This can come in the form of either an array of strings (i.e., ["Paper", "Pens", "Ink"]) or an array of objects ( i.e., [{text: "Paper", id: "748392"}, {text: "Ink", id: "890329"}]) NOTE: if using array of objects, it is required to use text and id as keys.',
    },
    haveFSClass: {
      table: { category: 'Markup' },
      description: 'If true it applies "fs-exclude" className, default valie is false.',
    },
    autoCompleteValue: {
      table: { category: 'Markup' },
      description: 'on: The browser may automatically complete entries. off: The browser may not automatically complete entries. ',
    },
    allowNewEntry: {
      table: { category: 'Behavior' },
      description: 'For use with typeahead; use if allowing users to add a new entry when they type in a value not included in the typeahead list. Default is false.',
    },
    multiple: {
      table: { category: 'Appearance' },
      description: 'For typeahead use. Enables multiple entry selection. Default is false.',
    },
    onFilter: {
      table: { category: 'Callbacks' },
      description: 'For typeahead use. Callback fires when a character is typed and returns the new filtered list.',
      action: 'onFilter callback function called.',
    },
    showDropdown: {
      table: { category: 'Appearance' },
      description: 'For typeahead use. Determines whether dropdown is shown; default is true.',
    },
    isMask: {
      table: { category: 'Appearance' },
      description: 'Hide view icon for input type password (i.e., when using for security code)',
    },
  },
}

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

const StyledContainer = styled.div`
  min-height: 280px;
  min-width: 480px;
  display: flex;
  align-items: center;
`

const TwoTextInput = styled.div`
  padding-left: 1rem;
`

const SvgWrapper = styled.div`
  width: fit-content;
`

const TextInputStoryDemo = (args) => {
  const [val, setVal] = useState('')

  const changeHandler = (e, value) => {
    setVal(value)
  }

  const charLimit = {
    maxCharText: 'characters remaining',
    remainingCharText: 'characters remaining',
    limit: 15,
  }

  return (
    <>
      <p>
        {val}
      </p>
      <TextInput
        {...args}
        onChange={changeHandler}
        clearInput={() => setVal('')}
        value={val}
        charLimit={charLimit}
        ariaLabel="textInput"
      />
    </>
  )
}

const TextInputStory = (args) => (
  <TextInputStoryDemo
    {...args}
  />
)

export const Base = TextInputStory.bind({})

const TextInputMultiLineLabelWithTooltipIconStoryDemo = (args) => {
  const [val, setVal] = useState('')

  const changeHandler = (e) => {
    const inputVal = e.target.value
    setVal(inputVal)
  }

  const argsTooltip = {
    backgroundColor: 'color_white',
    behavior: 'solid',
    children: 'Tooltip text',
    id: 'informationCircleToolTip',
    position: 'top',
    openModal: false,
    ariaLabel: 'More information about the input field',
    triggerElement: (
      <span>
        <InformationCircleIcon
          size={16}
          color="color_gray_400"
        />
      </span>
    ),
  }

  const children = 'Sample Tooltip Text'
  return (
    <>
      <Row>
        <Column
          span={11}
        >
          <TextInput
            {...args}
            multilineLabel={true}
            onChange={changeHandler}
            value={val}
            ariaLabel="textInput"
            label="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ultrices neque ornare aenean euismod elementum nisi. Sed vulputate mi sit amet. Pharetra diam sit amet nisl suscipit. Ut etiam sit amet nisl purus. Non consectetur a erat nam. Et netus et malesuada fames ac turpis."
            showEdit={false}
            showCloseBtn={false}
            multiple
            placeholder=""
          />
        </Column>
        <Column
          span={1}
        >
          <SvgWrapper>
            <Tooltip
              {...argsTooltip}
            >
              {children}
            </Tooltip>
          </SvgWrapper>
        </Column>
      </Row>
    </>
  )
}

export const TextInputMultiLineLabelWithTooltipIconStory = (args) => (
  <TextInputMultiLineLabelWithTooltipIconStoryDemo
    {...args}
  />
)
const TextInputMultiLineLabelStoryDemo = (args) => {
  const [val, setVal] = useState('')

  const changeHandler = (e) => {
    const inputVal = e.target.value
    setVal(inputVal)
  }

  return (
    <StyledContainer>
      <>
        <TextInput
          {...args}
          label="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ultrices neque ornare aenean euismod elementum nisi. Sed vulputate mi sit amet. Pharetra diam sit amet nisl suscipit. Ut etiam sit amet nisl purus. Non consectetur a erat nam. Et netus et malesuada fames ac turpis."
          multilineLabel={true}
          onChange={changeHandler}
          value={val}
          ariaLabel="textInput"
          showEdit={false}
          showCloseBtn={false}
          multiple
          placeholder=""
        />
        <TwoTextInput>
          <TextInput
            {...args}
            label="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ultrices neque ornare aenean euismod elementum nisi. Sed vulputate mi sit amet. Pharetra diam sit amet nisl suscipit. Ut etiam sit amet nisl purus. Non consectetur a erat nam. Et netus et malesuada fames ac turpis."
            multilineLabel={true}
            onChange={changeHandler}
            value={val}
            ariaLabel="textInput"
            showEdit={false}
            showCloseBtn={false}
            multiple
            placeholder=""
          />
        </TwoTextInput>
      </>
    </StyledContainer>
  )
}

export const TextInputMultiLineLabelStory = (args) => (
  <TextInputMultiLineLabelStoryDemo
    {...args}
  />
)

const TextInputMultiSelectionStoryDemo = (args) => {
  const [val, setVal] = useState('')

  const changeHandler = (e) => {
    const inputVal = e.target.value
    setVal(inputVal)
  }

  return (
    <StyledContainer>
      <TextInput
        {...args}
        options={objResults}
        textInputType="typeAhead"
        onChange={changeHandler}
        value={val}
        ariaLabel="textInput"
        showEdit={false}
        showCloseBtn={false}
        multiple
        placeholder=""
      />
    </StyledContainer>
  )
}

export const TextInputMultiSelectionStory = (args) => (
  <TextInputMultiSelectionStoryDemo
    {...args}
  />
)

const TextInputTypeAHeadStoryDemo = (args) => {
  const [val, setVal] = useState('')

  const changeHandler = (e) => {
    const inputVal = e.target.value
    setVal(inputVal)
  }

  return (
    <StyledContainer>
      <TextInput
        {...args}
        options={objResults}
        textInputType="typeAhead"
        onChange={changeHandler}
        value={val}
        ariaLabel="textInput"
        showEdit={false}
        showSearchBtn
      />
    </StyledContainer>
  )
}

export const TextInputTypeAHeadStory = (args) => (
  <TextInputTypeAHeadStoryDemo
    {...args}
  />
)

const TextInputNoOverlapingOnIconDemo = (args) => {
  const [val, setVal] = useState('')

  const changeHandler = (e) => {
    const inputVal = e.target.value
    setVal(inputVal)
  }

  const charLimit = {
    maxCharText: 'characters remaining',
    remainingCharText: 'characters remaining',
    limit: 500,
  }
  return (
    <TextInput
      {...args}
      onChange={changeHandler}
      clearInput={() => setVal('')}
      value={val}
      charLimit={charLimit}
      showEdit={false}
    />
  )
}

export const TextInputNoOverlapingOnIcon = (args) => (
  <TextInputNoOverlapingOnIconDemo
    {...args}
  />
)

TextInputNoOverlapingOnIcon.parameters = {
  docs: {
    source: {
      code: TextInputNoOverlapingOnIconCode,
    },
  },
}

const TextInputFocusProgramaticallyDemo = (args) => {
  const [val, setVal] = useState('')
  const storyRef = useRef()

  const changeHandler = (e) => {
    const inputVal = e.target.value
    setVal(inputVal)
  }

  const charLimit = {
    maxCharText: 'characters remaining',
    remainingCharText: 'characters remaining',
    limit: 500,
  }
  return (
    <>
      <TextInput
        {...args}
        onChange={changeHandler}
        clearInput={() => setVal('')}
        value={val}
        charLimit={charLimit}
        ref={storyRef}
        showEdit={false}
      />
      <Button
        onClickHandler={() => storyRef.current.focus()}
      >
        Focus on input
      </Button>
    </>
  )
}

export const TextInputFocusProgramatically = (args) => (
  <TextInputFocusProgramaticallyDemo
    {...args}
  />
)

TextInputFocusProgramatically.parameters = {
  docs: {
    source: {
      code: TextInputFocusProgramaticallyCode,
    },
  },
}

export const TextInputCustomRegexSupport = (args) => {
  return (
    <>
      <TextInput
        {...args}
        type="custom"
        typeRegex="^\d{1,5}$"
        placeholder="Please enter a zipcode (e.g.: 01725-8767)"
        showCloseBtn={false}
        showEdit={false}
        isDecimal={false}
        maxLength={10}
      />
    </>
  )
}

TextInputCustomRegexSupport.parameters = {
  docs: {
    source: {
      code: TextInputCustomRegexSupportCode,
    },
  },
}

export const TextInputWithMask = (args) => {
  return (
    <>
      <TextInput
        {...args}
        type="password"
        placeholder="Please enter a CVV (e.g.: 123)"
        showCloseBtn={false}
        showEdit={false}
        isDecimal={false}
        maxLength={3}
        isMask={true}
      />
    </>
  )
}

TextInputWithMask.parameters = {
  docs: {
    source: {
      code: TextInputWithMaskCode,
    },
  },
}

const TextInputWithDecimalValueDemo = (args) => {
  const [val, setVal] = useState('')

  const changeHandler = (e, value) => {
    setVal(value)
  }

  return (
    <TextInput
      {...args}
      placeholder="Please enter decimal value"
      onChange={changeHandler}
      clearInput={() => setVal('')}
      value={val}
      ariaLabel="textInput"
      type="number"
      isDecimal={true}
      showEdit={false}
    />
  )
}

export const TextInputWithDecimalValue = (args) => (
  <TextInputWithDecimalValueDemo
    {...args}
  />
)

TextInputWithDecimalValue.parameters = {
  docs: {
    source: {
      code: TextInputWithDecimalValueCode,
    },
  },
}
