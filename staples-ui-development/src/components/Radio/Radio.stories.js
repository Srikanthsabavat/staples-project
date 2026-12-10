import React, { useState } from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import ArsIcon from '../../icons/ars'
import CheckIcon from '../../icons/check'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { tokens } from '../../styles/tokens'
import { Badge } from '../Badge/Badge'
import { Button } from '../Button/Button'
import { Radio } from './Radio'
import { radioDocs } from './Radio.docs'

export default {
  title: 'Components/Forms/Radio',
  component: Radio,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.radio,
    },
    docs: {
      description: {
        component: radioDocs,
      },
    },
  },
  args: {
    selectedValue: 0,
    size: 'lg',
    ariaLabel: '',
    role: 'radio',
    error: false,
    tabIndex: 0,
    variant: 'light',
    options: [],
    orientation: 'vertical',
  },
  argTypes: {
    size: {
      table: { category: 'Appearance' },
      description: 'Default value is lg, the size of text',
    },
    variant: {
      table: { category: 'Appearance' },
      description: 'Default variant is light, the background color',
    },
    error: {
      table: { category: 'Appearance' },
      description: 'It represents error and color is red',
    },
    selectedValue: {
      table: { category: 'Props' },
      description: 'Used to select the radio button by default, the id of the radio, or the value of the radio button',
    },
    options: {
      table: { category: 'Props' },
      description: 'An array. That contains list of objects of radio buttons,send id in each options for radio buttons id',
    },
    fontWeight: {
      table: { category: 'Props' },
      description: 'It represent the fontWeight of radio label. Default is normal. Other are lighter and bold',
    },
    onChange: {
      action: 'change event called ',
      table: { category: 'Callbacks' },
      description: 'When value needed get by call back function. Parameters sent with callback (value, index)',
    },
    ariaLabel: {
      table: { category: 'Attributes' },
      description: 'It represent ariaLabel of radio button',
    },
    role: {
      table: { category: 'Attributes' },
      description: 'It represent role of radio button',
    },
    tabIndex: {
      table: { category: 'Attributes' },
      description: 'Default tabIndex is 0.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    orientation: {
      table: { category: 'Appearance' },
      description: 'Sets the orientation of radio button group to be displayed vertically or horizontally.',
    },
  },
}

const Container = styled.div`
  background: #4d4d4f;
  padding: 20px;
`

const ProtectionPlanStoryContainer = styled.div`
  max-width: 680px;
`

const ProtectionPlanHeader = styled.div`
  color: ${tokens.color_black};
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  margin-bottom: 12px;
`

const ProtectionPlanRow = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  gap: 16px;
  min-height: ${(props) => (props.$hasBadge ? 56 : 44)}px;
`

const ProtectionPlanContent = styled.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  position: relative;
`

const ProtectionPlanBadge = styled.div`
  position: absolute;
  top: -22px;
  left: -38px;
`

const ProtectionPlanLabel = styled.span`
  color: ${tokens.color_black};
  font-size: 18px;
  line-height: 24px;
`

const ProtectionPlanPrice = styled.div`
  display: flex;
  align-items: baseline;
  flex: 0 0 auto;
  gap: 8px;
  margin-left: auto;
  color: ${tokens.color_black};

  strong {
    font-size: 24px;
    line-height: 28px;
  }

  span {
    color: ${tokens.color_gray_600};
    font-size: 16px;
    line-height: 20px;
  }
`

const AddProtectionPlanAction = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
`

const protectionPlanRadioCSS = `
  gap: 12px;
  width: 100%;

  [role='radio'] {
    width: 100%;
    border: 1px solid ${tokens.color_gray_300};
    border-radius: 8px;
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  [role='radio'][aria-checked='true'] {
    border: 2px solid ${tokens.color_blue_500};
  }

  [role='radio'] > div {
    align-items: center;
    min-height: 78px;
    box-sizing: border-box;
    padding: 22px 20px 16px;
  }

  [role='radio'] > div > div:first-child {
    align-self: center;
    width: 24px;
    min-width: 24px;
    height: 24px;
  }

  [role='radio'] > div > div:last-child {
    padding: 0 0 0 14px;
  }
`

const protectionPlanOptions = [
  {
    id: 'no-protection',
    value: 'no-protection',
    label: 'No protection',
  },
  {
    id: 'two-year-plan',
    value: 'two-year-plan',
    label: '2-Year plan',
    price: '$99.99',
    monthlyPrice: '$4.17/mo',
    recommended: true,
  },
  {
    id: 'four-year-plan',
    value: 'four-year-plan',
    label: '4-Year plan',
    price: '$199.99',
    monthlyPrice: '$8.33/mo',
  },
]

const RadioStory = (args) => (
  <Radio
    {...args}
    id="sparqId"
    options={[
      {
        value: 'Checked',
        text: 'Option 1',
        id: 0,
      },
      {
        value: 'Disabled',
        text: 'Disabled Option',
        id: 1,
        disabled: true,
      },
      {
        value: 'UnChecked',
        text: 'Option 2',
        id: 2,
      },
      {
        value: 'Error',
        text: 'Error Option',
        id: 3,
        error: true,
      },
    ]}
  />
)

export const Base = RadioStory.bind({})

Base.args = {}

export const WithDarkBackgrounds = () => (
  <Container>
    <Radio
      variant="dark"
      id="RadioExample1"
      selectedValue={0}
      options={[
        {
          value: 'Checked',
          text: 'Checked',
          id: 0,
        },
        {
          value: 'Disabled',
          text: 'Disabled',
          id: 1,
          disabled: true,
        },
        {
          value: 'UnChecked',
          text: 'UnChecked',
          id: 2,
        },
        {
          value: 'Error',
          text: 'Error',
          id: 3,
          error: true,
        },
      ]}
    />
  </Container>
)

const labelAndPricingWrapperStyle = {
  display: 'flex',
  justifyContent: 'space-between',
}

const additonalTextStyle = {
  backgroundColor: '#FFA9FC',
  padding: '5px',
  marginTop: '10px',
}

const pricingWrapperStyle = {
  background: '#ffb3f3' /* light pink */,
  padding: '2px',
  display: 'inline-block',
  height: '100%',
}

const pricingStyle = {
  color: 'black' /* deep pink */,
  fontSize: '16px',
  fontWeight: 'bold',
  textAlign: 'center',
  opacity: 0.7,
}

export const WithGrayBackgrounds = () => (
  <Radio
    variant="gray"
    id="withGrayBackgrounds"
    selectedValue={0}
    options={[
      {
        id: 0,
        value: 'buyOnce',
        text: (
          <>
            <div
              style={labelAndPricingWrapperStyle}
            >
              <div
                style={{ fontWeight: 'bold' }}
              >
                Buy once
              </div>
              <div
                style={pricingWrapperStyle}
              >
                <div
                  style={pricingStyle}
                >
                  $1,787.21
                </div>
              </div>
            </div>
            <div>
              <div
                style={additonalTextStyle}
              >
                Anything can go in here
              </div>
            </div>
          </>
        ),
      },
      {
        id: 1,
        value: 'Subscribe',
        text: (
          <>
            <div
              style={labelAndPricingWrapperStyle}
            >
              <div
                style={{ fontWeight: 'bold' }}
              >
                Subscribe to
                {' '}
                <span>
                  {' '}
                  <ArsIcon
                    size={16}
                    style={{ display: 'inline-block', marginBottom: '-3px' }}
                  />
                  {' '}
                </span>
                <span
                  style={{ color: tokens.brand_staples_blue, fontWeight: 'bold' }}
                >
                  AutoRestock
                </span>
                {' '}
                & save 5% on your first item! and some some some some some some some some some some extra text to flow in next line
              </div>
              <div
                style={{
                  background: '#ffb3f3' /* light pink */,
                  paddingTop: '8px',
                  display: 'inline-block',
                  minWidth: '100px',
                  height: '100%',
                }}
              >
                <div
                  style={{
                    color: '#f25b87' /* deep pink */,
                    fontSize: '16px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                  }}
                >
                  $1,640.52
                </div>
                <div
                  style={{
                    background: '#f25b87' /* deep pink */,
                    color: '#fff',
                    fontWeight: 'bold',
                    paddingRight: '6px',
                    fontSize: '12px',
                    width: '90%',
                    marginLeft: 'auto',
                    textAlign: 'end',
                  }}
                >
                  Save $117.18
                </div>
              </div>
            </div>
            <div
              style={additonalTextStyle}
            >
              <p>
                Anything can go in here with different width
              </p>
              lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vehicula, enim nec facilisis efficitur, nunc nisi fringilla nunc, nec facilisis nunc nisi nec nunc. Donec vehicula, enim nec facilisis
            </div>
          </>
        ),
      },
      {
        id: 2,
        value: 'Subscribed',
        text: (
          <>
            <div
              style={labelAndPricingWrapperStyle}
            >
              <div>
                {' '}
                <span>
                  <CheckIcon
                    color="color_green_600"
                    size={24}
                  />
                </span>
                <span>
                  Subscribed to
                </span>
                {' '}
                <span>
                  <ArsIcon
                    size={16}
                    style={{ display: 'inline-block', marginBottom: '-3px' }}
                  />
                </span>
                {' '}
                <span
                  style={{ color: tokens.brand_staples_blue, fontWeight: 'bold' }}
                >
                  AutoRestock
                </span>
                <span
                  style={{
                    color: 'blue',
                    fontWeight: 'bold',
                    marginLeft: '5px',
                    textDecoration: 'underline',
                  }}
                >
                  <a
                    href="/manage"
                    target="_blank"
                    onClick={() => {
                      alert('Navigated successfully')
                    }}
                  >
                    Manage
                  </a>
                </span>
              </div>
              <div>
                <div
                  style={{
                    background: '#ffb3f3' /* light pink */,
                    paddingTop: '8px',
                    display: 'inline-block',
                    minWidth: '100px',
                    height: '100%',
                  }}
                >
                  <div
                    style={{
                      color: '#f25b87' /* deep pink */,
                      fontSize: '16px',
                      fontWeight: 'bold',
                      textAlign: 'center',
                    }}
                  >
                    $1,640.52
                  </div>
                  <div
                    style={{
                      background: '#f25b87' /* deep pink */,
                      color: '#fff',
                      fontWeight: 'bold',
                      paddingRight: '6px',
                      fontSize: '12px',
                      width: '90%',
                      marginLeft: 'auto',
                      textAlign: 'end',
                    }}
                  >
                    Save $117.18
                  </div>
                </div>
              </div>
            </div>
          </>
        ),
      },
      {
        id: 3,
        value: 'Error',
        text: 'Error',
        error: true,
      },
      {
        id: 4,
        value: 'Disabled',
        text: 'Disabled',
        disabled: true,
      },
    ]}
  />
)

const ProtectionPlansDemo = () => {
  const [selectedPlan, setSelectedPlan] = useState('no-protection')

  return (
    <ProtectionPlanStoryContainer>
      <ProtectionPlanHeader>
        Protection plan options
      </ProtectionPlanHeader>
      <Radio
        id="radio-protection-plan-picker"
        selectedValue={selectedPlan}
        customCSS={protectionPlanRadioCSS}
        onChange={(value) => setSelectedPlan(value)}
        options={protectionPlanOptions.map((option) => ({
          id: option.id,
          value: option.value,
          text: (
            <ProtectionPlanRow
              $hasBadge={option.recommended}
            >
              <ProtectionPlanContent>
                {option.recommended && (
                  <ProtectionPlanBadge>
                    <Badge
                      type="primary"
                      size="sm"
                    >
                      Staples recommended
                    </Badge>
                  </ProtectionPlanBadge>
                )}
                <ProtectionPlanLabel>
                  {option.label}
                </ProtectionPlanLabel>
              </ProtectionPlanContent>
              {option.price && (
                <ProtectionPlanPrice>
                  <strong>
                    {option.price}
                  </strong>
                  <span>
                    {option.monthlyPrice}
                  </span>
                </ProtectionPlanPrice>
              )}
            </ProtectionPlanRow>
          ),
        }))}
      />
      <AddProtectionPlanAction>
        <Button
          onClickHandler={() => {}}
          variant="secondary"
        >
          Add to cart
        </Button>
      </AddProtectionPlanAction>
    </ProtectionPlanStoryContainer>
  )
}

const ProtectionPlansStory = () => <ProtectionPlansDemo />

export const ProtectionPlans = ProtectionPlansStory.bind({})

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.radio.id}
/>
