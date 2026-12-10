import PropTypes from 'prop-types'
import React, { useState, useRef, useId } from 'react'
import styled from 'styled-components'
import BarGraphIcon from '../../icons/bar-graph'
import HelpIcon from '../../icons/help'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'
import { Badge } from '../Badge/Badge'
import { Button } from '../Button/Button'
import { Tooltip } from '../Tooltip/Tooltip'
import { OptionPicker } from './OptionPicker'
import {
  docs,
  code,
  codeWithIcon,
  codeWithContainer,
  codeWithMultipleContainer,
} from './OptionPicker.docs'

const OptionsList = [
  {
    optionsLabel: 'Option Select',
    type: 'deselected',
    toolTipText: 'Option select',
  },
  {
    optionsLabel: 'Option unavailable',
    type: 'selected',
    toolTipText: 'Option unavailable',
  },
  {
    optionsLabel: 'Option Error',
    type: 'error',
    toolTipText: 'Option error',
  },
  {
    optionsLabel: 'Option unavailable Strike',
    type: 'unavailable-strike',
    toolTipText: 'Option unavailable strike',
  },
  {
    optionsLabel: 'Option unavailable Strike Selected',
    type: 'unavailable-strike-selected',
    toolTipText: 'Option unavailable strike selected',
  },
  {
    optionsLabel: 'Option disabled',
    type: 'disabled',
    toolTipText: 'Option disabled',
  },
  {
    optionsLabel: 'Option Deselected',
    type: 'deselected',
    toolTipText: 'Option deselected',
  },
  {
    optionsLabel: 'Option Deselected',
    type: 'deselected',
    toolTipText: 'Option deselected',
  },
]

export default {
  title: 'Components/Forms/OptionPicker',
  component: OptionPicker,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.optionPicker,
    },
    docs: {
      description: {
        component: docs,
      },
      source: {
        code,
      },
    },
  },
  argTypes: {
    children: {
      table: { category: 'Appearance' },
      description: 'Use the sub-components described above and see the code example for how to configure children.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'There are two sizes of option picker md, lg. Default is md',
    },
    onClickHandler: {
      action: 'option clicked.',
      table: { category: 'Callbacks' },
      description: 'Returns index of option clicked',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    ariaLabel: {
      table: { category: 'Accessibility' },
      description: 'Optional group-name override. Existing OptionPickerTitle content is used automatically when it is inside or immediately before the picker. Groups without a title fall back to Options.',
    },
    ariaLabelledBy: {
      table: { category: 'Accessibility' },
      description: 'Optional ID of a title elsewhere on the page. Titles inside or immediately before the picker are associated automatically. Takes precedence over ariaLabel.',
    },
    ariaDescribedBy: {
      table: { category: 'Accessibility' },
      description: 'IDs of help text for the whole group. Existing descriptions are retained when an error is shown.',
    },
    errorMsg: {
      table: { category: 'Accessibility' },
      description: 'Shows a group validation error, describes the group, and marks it invalid. Clear this prop when validation succeeds.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    defaultActiveOption: {
      table: { category: 'Markup' },
      description: 'To pass default active option index. Default is -1',
    },
  },
}

const StoryContainer = styled.div``
const StyledSpan = styled.div`
  margin-right: 10px;
`
const StyledSquareContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`
const StyledSqaureWrap = styled.div`
  min-height: 70px;
  display: flex;
  align-items: center;
`
const StyledSqaure = styled.div`
  width: ${(props) => (props.type === 'even' ? 77 : 98)}px;
  height: ${(props) => (props.type === 'even' ? 32 : 56)}px;
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_gray_300};
  box-shadow: 0 0 6px rgba(155, 155, 155, 0.7);
`
const StyledTitle = styled.div`
  font-family: ${typography.type.motiva_medium};
  span {
    font-family: ${typography.type.motiva};
  }
`
const StyledSubTitle = styled.div`
  font-size: 12px;
  width: 135px;
  text-align: center;
  line-height: 16px;
`
const StyledSubHeading = styled.div`
  font-size: 16px;
  font-weight: 500;
  font-family: ${typography.type.motiva_bold};
  margin-left: 10px;
`
const StyledRectangleContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: start;
  width: 208px;
  border-radius: 8px;
`
const StyledText = styled.span`
  font-size: 14px;
  font-weight: 300;
  margin-right: 5px;
`
const StyledTextContainer = styled.div`
  display: flex;
  align-items: center;
  font-family: ${typography.type.motiva};
  margin-bottom: 8px;
`
const StyledTextTitle = styled.div`
  font-family: ${typography.type.motiva_bold};
  span {
    font-family: ${typography.type.motiva};
    font-size: 12px;
  }
`
const StyledWrapper = styled.div`
  margin: 8px 0 0 0;
`

const StyledFlex = styled.div`
  display: block;
`
const StyledColumn = styled.div`
  display: flex;
`

const StyledProtectionPlanOption = styled.div`
  position: relative;
`

const StyledPlanHelp = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;

  button {
    align-items: center;
    background: transparent;
    border: 0;
    cursor: pointer;
    display: flex;
    height: 24px;
    justify-content: center;
    padding: 0;
    width: 24px;

    &:focus-visible {
      outline: 2px solid ${tokens.color_blue_500};
      outline-offset: 2px;
    }
  }
`

const ProtectionPlanOption = ({ index, plan, price, monthly, details, bestValue = false }) => {
  const tooltipId = useId()
  return (
    <StyledProtectionPlanOption>
      <OptionPicker.OptionsListItem
        index={index}
      >
        <OptionPicker.OptionsListLabel
          type="deselected"
          alignItem="start"
        >
          <StyledRectangleContainer>
            <StyledTextContainer>
              <StyledText>
                {plan}
              </StyledText>
            </StyledTextContainer>
            <StyledTextTitle>
              {price}
              {monthly && (
                <span>
                  {` about ${monthly}/mo`}
                </span>
              )}
            </StyledTextTitle>
            {bestValue && (
              <StyledWrapper>
                <Badge
                  type="primary"
                  size="sm"
                >
                  Best Value
                </Badge>
              </StyledWrapper>
            )}
          </StyledRectangleContainer>
        </OptionPicker.OptionsListLabel>
      </OptionPicker.OptionsListItem>
      {/* Keep the help button outside the radio so it has its own action and accessible name. */}
      <StyledPlanHelp>
        <Tooltip
          id={`protection-plan-help-${tooltipId}`}
          maxWidth={240}
          triggerElement={
            <button
              type="button"
              aria-label={`Learn more about ${plan.toLowerCase().replace(/ plan$/, '')} plan`}
            >
              <HelpIcon
                size={16}
                color="color_gray_600"
              />
            </button>
          }
        >
          {details}
        </Tooltip>
      </StyledPlanHelp>
    </StyledProtectionPlanOption>
  )
}

ProtectionPlanOption.propTypes = {
  index: PropTypes.number.isRequired,
  plan: PropTypes.string.isRequired,
  price: PropTypes.string.isRequired,
  monthly: PropTypes.string,
  details: PropTypes.string.isRequired,
  bestValue: PropTypes.bool,
}

const OptionPickerDemo = (args) => {
  const [optionIndex, setOptionIndex] = useState('none')

  return (
    <StoryContainer>
      <OptionPicker.OptionPickerTitle
        ariaLabel="OptionPicker without Tooltips"
      >
        OptionPicker without Tooltips
      </OptionPicker.OptionPickerTitle>
      <OptionPicker
        {...args}
        onClickHandler={(index) => setOptionIndex(index)}
      >
        {OptionsList.map((el, index) => (
          <OptionPicker.OptionsListItem
            index={index}
            key={index}
          >
            <OptionPicker.OptionsListLabel
              type={el.type}
              label={el.optionsLabel}
            />
          </OptionPicker.OptionsListItem>
        ))}
      </OptionPicker>
      <div>
        option clicked:
        {optionIndex}
      </div>
    </StoryContainer>
  )
}

const OptionPickerStory = (args) => <OptionPickerDemo
  {...args}
/>

export const Base = OptionPickerStory.bind({})

Base.args = {
  customCSS: '',
  size: 'md',
  defaultActiveOption: 1,
}

const OptionPickerTooltipDemo = () => {
  const [optionIndex, setOptionIndex] = useState('none')

  return (
    <StoryContainer>
      <OptionPicker.OptionPickerTitle>
        OptionPicker with Tooltips
      </OptionPicker.OptionPickerTitle>
      <OptionPicker
        onClickHandler={(index) => setOptionIndex(index)}
      >
        {OptionsList.map((el, index) => (
          <Tooltip
            id={`${el.optionsLabel} ${index}`}
            key={`tooltip ${index}`}
            triggerElement={
              <OptionPicker.OptionsListItem
                index={index}
              >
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
      <div>
        option clicked:
        {optionIndex}
      </div>
    </StoryContainer>
  )
}

const OptionPickerTooltipStory = () => <OptionPickerTooltipDemo />

export const WithTooltip = OptionPickerTooltipStory.bind({})

WithTooltip.args = {}

const OptionPickerWithIconDemo = (args) => {
  const [optionIndex, setOptionIndex] = useState('none')

  return (
    <StoryContainer>
      <OptionPicker.OptionPickerTitle
        ariaLabel="OptionPicker with icons"
      >
        OptionPicker with icons
      </OptionPicker.OptionPickerTitle>
      <OptionPicker
        {...args}
        onClickHandler={(index) => setOptionIndex(index)}
      >
        {OptionsList.map((el, index) => (
          <OptionPicker.OptionsListItem
            index={index}
            key={index}
            tabIndex="0"
            role="button"
            aria-labelledby={`label-${index}`}
          >
            <OptionPicker.OptionsListLabel
              id={`label-${index}`}
              type={el.type}
              label={el.optionsLabel}
            >
              <StyledSpan>
                <BarGraphIcon
                  size={20}
                  color="color_gray_600"
                />
              </StyledSpan>
              {el.optionsLabel}
            </OptionPicker.OptionsListLabel>
          </OptionPicker.OptionsListItem>
        ))}
      </OptionPicker>
      <div>
        option clicked:
        {optionIndex}
      </div>
    </StoryContainer>
  )
}

const OptionPickerWithIconStory = (args) => (
  <OptionPickerWithIconDemo
    {...args}
  />
)

export const WithIcon = OptionPickerWithIconStory.bind({})

WithIcon.args = {
  customCSS: '',
  size: 'md',
  defaultActiveOption: 1,
}

WithIcon.parameters = {
  docs: {
    source: {
      code: codeWithIcon,
    },
  },
}

const OptionPickerWithContainerDemo = (args) => {
  const [optionIndex, setOptionIndex] = useState('none')
  const optionsRef = useRef()
  return (
    <StoryContainer>
      <OptionPicker.OptionPickerTitle
        ariaLabel="OptionPicker with icons"
      >
        OptionPicker with icons
      </OptionPicker.OptionPickerTitle>
      <OptionPicker
        {...args}
        ref={optionsRef}
        onClickHandler={(index) => setOptionIndex(index)}
      >
        {OptionsList.map((el, index) => (
          <OptionPicker.OptionsListItem
            index={index}
            key={index}
          >
            <OptionPicker.OptionsListLabel
              type={el.type}
              label={el.optionsLabel}
              alignItem="start"
            >
              <StyledSquareContainer>
                <StyledSqaureWrap>
                  <StyledSqaure
                    type={index % 2 ? 'even' : 'odd'}
                  />
                </StyledSqaureWrap>

                <StyledTitle>
                  {index % 2 ? 'Minii' : 'Standard'}
                  <span>
                    {' '}
                    {index % 2 ? '(1⅛” x 2¾”)' : '(2” x 3½”)'}
                  </span>
                </StyledTitle>
                <StyledSubTitle>
                  {index % 2 ? 'Stand out from the crowd' : 'Tried & true size'}
                </StyledSubTitle>
              </StyledSquareContainer>
            </OptionPicker.OptionsListLabel>
          </OptionPicker.OptionsListItem>
        ))}
      </OptionPicker>
      <Button
        onClickHandler={() => optionsRef.current.setActiveOption(5)}
      >
        With Ref setActiveOption to option 5
      </Button>
      <div>
        option clicked:
        {optionIndex}
      </div>
    </StoryContainer>
  )
}

const OptionPickerWithContainerStory = (args) => (
  <OptionPickerWithContainerDemo
    {...args}
  />
)

export const WithContainer = OptionPickerWithContainerStory.bind({})

WithContainer.args = {
  customCSS: '',
  size: 'lg',
  defaultActiveOption: 1,
}

WithContainer.parameters = {
  docs: {
    source: {
      code: codeWithContainer,
    },
  },
}

const OptionPickerWithMultipleContainerDemo = (args) => {
  const [optionIndex, setOptionIndex] = useState('none')

  return (
    <StoryContainer>
      <OptionPicker
        {...args}
        onClickHandler={(index) => setOptionIndex(index)}
        size="md"
        variant="vertical"
      >
        <StyledFlex>
          <StyledSubHeading>
            Protect Your Purchase
          </StyledSubHeading>
          <StyledColumn>
            <OptionPicker.OptionsListItem
              index={0}
            >
              <OptionPicker.OptionsListLabel
                type="selected"
                label="No Protection Plan"
              />
            </OptionPicker.OptionsListItem>
          </StyledColumn>
        </StyledFlex>

        <StyledFlex>
          <StyledSubHeading>
            Standard Protection Plan
          </StyledSubHeading>
          <StyledColumn>
            <ProtectionPlanOption
              index={1}
              plan="2-Year plan"
              price="$99.99"
              monthly="4.17"
              details="Example standard protection plan: 2 years for $99.99. Review the plan terms for coverage details."
            />
            <ProtectionPlanOption
              index={2}
              plan="4-Year plan"
              price="$99.99"
              monthly="5.17"
              details="Example standard protection plan: 4 years for $99.99. Review the plan terms for coverage details."
            />
          </StyledColumn>
        </StyledFlex>

        <StyledFlex>
          <StyledSubHeading>
            Accident Protection Plan
          </StyledSubHeading>
          <StyledColumn>
            <ProtectionPlanOption
              index={3}
              plan="2-Year plan"
              price="$199.99"
              monthly="54.17"
              details="Example accident protection plan: 2 years for $199.99. Review the plan terms for coverage details."
            />
            <ProtectionPlanOption
              index={4}
              plan="4-Year plan"
              price="$299.99"
              monthly="58.17"
              details="Example accident protection plan: 4 years for $299.99. Review the plan terms for coverage details."
              bestValue
            />
          </StyledColumn>
        </StyledFlex>
      </OptionPicker>
      <div>
        option clicked:
        {optionIndex}
      </div>
    </StoryContainer>
  )
}

const OptionPickerWithMultipleContainerStory = (args) => (
  <OptionPickerWithMultipleContainerDemo
    {...args}
  />
)

export const WithMultipleContainer = OptionPickerWithMultipleContainerStory.bind({})

WithMultipleContainer.args = {
  customCSS: '',
  size: 'lg',
  defaultActiveOption: 0,
}

WithMultipleContainer.parameters = {
  docs: {
    source: {
      code: codeWithMultipleContainer,
    },
  },
}

/**
 * SKU-like protection plan story:
 * - Main header + subtext
 * - "No protection plan" + two paid plans
 * - Separate tooltip help buttons beside the paid radio options
 * This mirrors the real SKU page structure so we can test keyboard + SR behavior.
 */
const SkuProtectionPlanLikeDemo = (args) => {
  const [optionIndex, setOptionIndex] = useState('none')

  return (
    <StoryContainer>
      <div
        style={{ marginBottom: 12 }}
      >
        <StyledSubHeading>
          Protect your purchase
        </StyledSubHeading>
        <div
          style={{ maxWidth: 420, fontSize: 12, lineHeight: '16px' }}
        >
          Tech help available for set-up &amp; troubleshooting. If something happens that we can&apos;t repair it, we&apos;ll replace or reimburse you.
        </div>
      </div>

      <OptionPicker
        {...args}
        id="PPSection"
        onClickHandler={(index) => setOptionIndex(index)}
        size="md"
        variant="vertical"
      >
        {/* No protection plan */}
        <StyledFlex>
          <StyledColumn>
            <OptionPicker.OptionsListItem
              index={0}
            >
              <OptionPicker.OptionsListLabel
                type="selected"
                alignItem="start"
                label="No protection plan"
              >
                <StyledRectangleContainer>
                  <StyledText>
                    No protection plan
                  </StyledText>
                </StyledRectangleContainer>
              </OptionPicker.OptionsListLabel>
            </OptionPicker.OptionsListItem>
          </StyledColumn>
        </StyledFlex>

        {/* Standard protection plan (mirrors SKU page) */}
        <StyledFlex>
          <StyledSubHeading>
            Standard Protection Plan
          </StyledSubHeading>
          <StyledColumn>
            <ProtectionPlanOption
              index={1}
              plan="3-Year"
              price="$49.99"
              details="Example 3-year protection plan: $49.99. Review the plan terms for coverage details."
            />

            <ProtectionPlanOption
              index={2}
              plan="5-Year"
              price="$79.99"
              details="Example 5-year protection plan: $79.99. Review the plan terms for coverage details."
            />
          </StyledColumn>
        </StyledFlex>
      </OptionPicker>

      <div>
        option clicked:
        {optionIndex}
      </div>
    </StoryContainer>
  )
}

const SkuProtectionPlanLikeStory = (args) => (
  <SkuProtectionPlanLikeDemo
    {...args}
  />
)

export const SkuProtectionPlanLike = SkuProtectionPlanLikeStory.bind({})

SkuProtectionPlanLike.args = {
  customCSS: '',
  size: 'lg',
  defaultActiveOption: 0,
}
