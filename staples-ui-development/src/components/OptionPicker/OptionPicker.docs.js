export const docs = `
  Option pickers are a variety of radio button that display text or graphic elements in boxes rather than traditional radio button display.

  ## Required Subcomponents
   - OptionPicker.OptionsListItem (component that holds the label and can be used with tooltip component)
    - index: This will be returned from onClickHandler
   - OptionPicker.OptionsListLabel (label for the option)
    - type: These are the type strings: selected, deselected, unavailable, disabled, error, unavailable-strike, unavailable-strike-selected

  Selection uses the picker's active option. Click an option or use the arrow keys to change it. Use the existing defaultActiveOption prop for an initial selection, or setActiveOption through a ref to change it programmatically. Selected borders follow this state, including options with type="selected" or type="unavailable-strike-selected"; these type names do not pin an option as selected. Error and unavailable styling is retained.


  ## Optional Subcomponents
   - OptionPicker.OptionPickerTitle (If your option picker needs a title.)


   ## Ref
   ***setActiveOption*** : Method setActiveOption passed from ref (only wanted to change the option position without calling the onClick.)

  ## Accessibility
  Existing usage works without new props. OptionPicker automatically uses an OptionPickerTitle inside the group or immediately before it as its accessible name. Titles receive an ID when one is not supplied. Groups without a title use Options as a fallback name.

  ariaLabel and ariaLabelledBy are optional overrides for a custom name or a title elsewhere on the page. ariaDescribedBy and errorMsg are optional when an application needs additional help text or specific validation wording.

  Use errorMsg on OptionPicker for a validation error such as a missing selection. OptionsListItem also accepts errorMsg to explain why an option marked type="error" is invalid. Its default is "This option is invalid. Choose another option." Existing ariaDescribedBy help text is retained.

  An error option marks the group invalid when it is selected. An unselected error option keeps its own description without invalidating the group. Validation state clears when the error prop is cleared or a valid option is selected.

  Error descriptions and option IDs are generated per instance. Do not depend on generated IDs in application selectors.

  ## Help beside an option
  Use Tooltip with a named button for plan details. Keep the help button beside OptionsListItem in the DOM, even if it appears inside the option card visually. This gives help its own action and accessible name without changing the selected option. The protection-plan examples demonstrate this pattern.
 
`

export const code = `
<>
  <OptionPicker.OptionPickerTitle>
    OptionPicker with Tooltips
  </OptionPicker.OptionPickerTitle>
  <OptionPicker onClickHandler={() => {}}>
    // without Tooltip component
    {OptionsList.map((el, index) => (
      <OptionPicker.OptionsListItem index={index} key={index}>
        <OptionPicker.OptionsListLabel
          type={el.type}
          label={el.optionsLabel}
        />
      </OptionPicker.OptionsListItem>
    ))}

    // with Tooltip component
    {OptionsList.map((el, index) => (
      <Tooltip
        id={el.optionsLabel + index}
        key={tooltip index}
        triggerElement={
          <OptionPicker.OptionsListItem index={index}>
            <OptionPicker.OptionsListLabel
              type={el.type}
              label={el.optionsLabel}
            />
          </OptionPicker.OptionsListItem>
        }
      >
        {el.toolTipText}
      </Tooltip>
    ))}
  </OptionPicker>
</>
`

export const codeWithIcon = `
import BarGraphIcon from 'staples-ui/dist/icons/bar-graph'

<>
<OptionPicker.OptionPickerTitle ariaLabel="OptionPicker with icons">
OptionPicker with icons
</OptionPicker.OptionPickerTitle>
<OptionPicker {...args} onClickHandler={(index) => setOptionIndex(index)}>
{OptionsList.map((el, index) => (
  <OptionPicker.OptionsListItem index={index} key={index}>
    <OptionPicker.OptionsListLabel
      type={el.type}
      label={el.optionsLabel}
    >
      <StyledSpan>
        <BarGraphIcon size={20} color="color_gray_600" />
      </StyledSpan>
      {el.optionsLabel}
    </OptionPicker.OptionsListLabel>
  </OptionPicker.OptionsListItem>
))}
</OptionPicker>
</>
`

export const codeWithContainer = `
<StoryContainer>
      <OptionPicker.OptionPickerTitle ariaLabel="OptionPicker with icons">
        OptionPicker with icons
      </OptionPicker.OptionPickerTitle>
      <OptionPicker {...args} onClickHandler={(index) => setOptionIndex(index)}>
        {OptionsList.map((el, index) => (
          <OptionPicker.OptionsListItem index={index} key={index}>
            <OptionPicker.OptionsListLabel
              type={el.type}
              label={el.optionsLabel}
              alignItem="start"
            >
              <StyledSquareContainer>
                <StyledSqaureWrap>
                  <StyledSqaure type={index % 2 ? 'even' : 'odd'} />
                </StyledSqaureWrap>

                <StyledTitle>
                  {index % 2 ? 'Minii' : 'Standard'}
                  <span> {index % 2 ? '(1⅛” x 2¾”)' : '(2” x 3½”)'}</span>
                </StyledTitle>
                <StyledSubTitle>
                  {index % 2 ? 'Stand out from the crowd' : 'Tried & true size'}
                </StyledSubTitle>
              </StyledSquareContainer>
            </OptionPicker.OptionsListLabel>
          </OptionPicker.OptionsListItem>
        ))}
      </OptionPicker>
      <div>option clicked: {optionIndex}</div>
    </StoryContainer>
`

export const codeWithMultipleContainer = `
import React, { useId, useState } from 'react'
import { OptionPicker, Tooltip } from 'staples-ui'
import HelpIcon from 'staples-ui/dist/icons/help'

const ProtectionPlanOption = ({ index, plan, price, details }) => {
  const helpId = useId()
  return (
    <div style={{ position: 'relative' }}>
      <OptionPicker.OptionsListItem index={index}>
        <OptionPicker.OptionsListLabel type="deselected" alignItem="start">
          <div style={{ width: 208, paddingRight: 24 }}>
            <div>{plan}</div>
            <strong>{price}</strong>
          </div>
        </OptionPicker.OptionsListLabel>
      </OptionPicker.OptionsListItem>
      {/* Help has its own action, separate from selecting the radio. */}
      <div style={{ position: 'absolute', right: 10, top: 10 }}>
        <Tooltip
          id={'protection-plan-help-' + helpId}
          maxWidth={240}
          triggerElement={
            <button
              type="button"
              aria-label={'Learn more about ' + plan}
              style={{ display: 'flex', background: 'transparent', border: 0, padding: 0, cursor: 'pointer' }}
            >
              <HelpIcon size={16} color="color_gray_600" />
            </button>
          }
        >
          {details}
        </Tooltip>
      </div>
    </div>
  )
}

const ProtectionPlanExample = () => {
  const [optionIndex, setOptionIndex] = useState('none')
  return (
    <>
      <OptionPicker.OptionPickerTitle>Protect your purchase</OptionPicker.OptionPickerTitle>
      <OptionPicker
        defaultActiveOption={0}
        onClickHandler={setOptionIndex}
        size="md"
        variant="vertical"
      >
        <OptionPicker.OptionsListItem index={0}>
          <OptionPicker.OptionsListLabel label="No Protection Plan" />
        </OptionPicker.OptionsListItem>
        <div>Standard Protection Plan</div>
        <div style={{ display: 'flex' }}>
          <ProtectionPlanOption
            index={1}
            plan="2-Year plan"
            price="$99.99"
            details="Example standard protection plan: 2 years for $99.99. Review the plan terms for coverage details."
          />
          <ProtectionPlanOption
            index={2}
            plan="4-Year plan"
            price="$99.99"
            details="Example standard protection plan: 4 years for $99.99. Review the plan terms for coverage details."
          />
        </div>
        <div>Accident Protection Plan</div>
        <div style={{ display: 'flex' }}>
          <ProtectionPlanOption
            index={3}
            plan="2-Year plan"
            price="$199.99"
            details="Example accident protection plan: 2 years for $199.99. Review the plan terms for coverage details."
          />
          <ProtectionPlanOption
            index={4}
            plan="4-Year plan"
            price="$299.99"
            details="Example accident protection plan: 4 years for $299.99. Review the plan terms for coverage details."
          />
        </div>
      </OptionPicker>
      <div>option clicked: {optionIndex}</div>
    </>
  )
}
`
