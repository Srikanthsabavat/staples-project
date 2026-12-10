/* eslint-disable no-console */
import React from 'react'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { hasInvalidCharacters } from '../../utility/validation'
import { Button } from '../Button/Button'
import { CheckBox } from '../CheckBox/CheckBox'
import { Dropdown } from '../Dropdown/Dropdown'
import { Row, Column } from '../Grid/Grid'
import { LocationSearchInput } from '../LocationSearchInput/LocationSearchInput'
import { TextArea } from '../TextArea/TextArea'
import { TextInput } from '../TextInput/TextInput'
import { Toggle } from '../Toggle/Toggle'
import { FormikExample } from './Formik.docs'
import { FormikElement } from './FormikElement'
import { FormikWrapper } from './FormikWrapper'
import { states } from './States'

export default {
  title: 'Components/Forms/Formik',
  component: FormikWrapper,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.formik,
    },
    docs: {
      source: {
        code: FormikExample,
      },
    },
  },
  argTypes: {
    children: {
      table: { category: 'Markup' },
      description: 'All form elements passed as children',
    },
    initialValues: {
      table: { category: 'Props' },
      description: 'Initial vlaues for form elements',
    },
    formMethod: {
      table: { category: 'Props' },
      description: 'Form method attribute.',
    },
    onSubmit: {
      action: 'submit event called ',
      table: { category: 'Callbacks' },
      description: 'It gets called when form gets submitted',
    },
    validationSchema: {
      table: { category: 'Props' },
      description: 'Validation schema used to validate the form inputs',
    },
    footerContent: {
      table: { category: 'Props' },
      description: 'Used to pass submit, cancel or reset buttons for a form.',
    },
    enableReinitialize: {
      table: { category: 'Props' },
      description: 'Default is false. Control whether Formik should reset the form if initialValues changes (using deep equality).',
    },
    defineSubmitOnForm: {
      table: { category: 'Props' },
      description: 'Boolean to defin submit is within form or not, by default false.',
    },
    defineResetOnForm: {
      table: { category: 'Props' },
      description: 'Boolean to defin reset is within form or not, by default false.',
    },
    disableSubmit: {
      table: { category: 'Props' },
      description: 'Boolean to disable submit  button, by default false.',
    },
    callbackFnOnErrors: {
      action: 'callbackFnOnErrors event called ',
      table: { category: 'Callbacks' },
      description: 'Fires when there is an error onSubmit',
    },
    preventEnterKey: {
      table: { category: 'Props' },
      description: 'Prevent submitting form by using enter key.',
    },
    callbackFnToFormikRef: {
      action: 'callbackFnToFormikRef event called ',
      table: { category: 'Callbacks' },
      description: 'callback function for formik ref called',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'Used to define customs css to footer elements or buttons.',
    },
    focusOnFirstElement: {
      table: { category: 'Props' },
      description: 'Boolean defines to focus on first element on form or not, default value is true.',
    },
    focusOnFirstError: {
      table: { category: 'Props' },
      description: 'Boolean defines to focus on first error element on form or not, default value is true.',
    },
  },
}

const initialValues = {
  firstName: 'working',
  textArea: 'testing',
  isChecked: true,
  location: '',
  email: '',
  phone: '',
  sortBy: '',
  zipCode: '',
  city: '',
  state: '',
  showEdit: '',
  password: '',
  number: '',
  toggle: false,
}

const onSubmit = (values) => {
  console.log(JSON.stringify(values, null, 2))
}

const validateForInvliadChars = (value) => {
  let error
  if (hasInvalidCharacters(value)) {
    error = 'Only special character space is allowed'
  }
  return error
}

const list = ['Test1', 'Case1', 'Test2', 'Case2']

const FormikStory = (args) => {
  const onBlurHandler = (e, selectValue) => {
    console.log(e, selectValue, 'blur method called')
  }

  return (
    <FormikWrapper
      {...args}
      initialValues={initialValues}
      onSubmit={onSubmit}
      disableSubmit
      footerContent={{
        style: { float: 'left' },
        components: [
          {
            component: Button,
            btnLabel: 'Submit',
            type: 'Submit',
            props: {
              id: 'submit',
              title: 'Submit',
              type: 'submit',
              version: 'sparq',
            },
          },
          {
            component: Button,
            btnLabel: 'Cancel',
            props: {
              id: 'cancel',
              title: 'Cancel',
              type: 'button',
              version: 'sparq',
              onClickHandler: (event) => {
                event.preventDefault()
              },
            },
          },
        ],
      }}
    >
      <Row>
        <Column>
          <FormikElement
            name="firstName"
            component={TextInput}
            label="First Name"
            placeholder="First Name"
            isRequired
            ariaLabel="first name"
            validate={validateForInvliadChars}
            onBlur={onBlurHandler}
          />
        </Column>
      </Row>

      <Row>
        <Column>
          <FormikElement
            name="showEdit"
            component={TextInput}
            label="Show Edit"
            placeholder="Enable/Disables edit icon"
            isRequired
            showEdit={true}
          />
        </Column>
      </Row>

      <Row>
        <Column>
          <FormikElement
            name="email"
            component={TextInput}
            label="Email"
            placeholder="email@staples.com"
            isRequired
            validateOnChange
            ariaLabel="email"
            type="email"
          />
        </Column>
      </Row>
      <Row>
        <Column>
          <FormikElement
            name="password"
            component={TextInput}
            label="Password"
            isRequired
            validateOnChange
            type="password"
            minLength={3}
            maxLength={5}
          />
        </Column>
      </Row>
      <Row>
        <Column>
          <FormikElement
            name="phone"
            component={TextInput}
            label="Phone"
            placeholder="(508) 820-3020"
            isRequired
            validateOnChange
            ariaLabel="phone"
            type="phone"
          />
        </Column>
      </Row>
      <Row>
        <Column>
          <FormikElement
            name="addressLine1"
            component={LocationSearchInput}
            label="Address Line 1"
            placeholder="Address Line 1"
            validateOnChange
            isRequired
            isFullZipCode
            ariaLabel="Address Line 1"
            maxLength={50}
            onSelect={(a, b, c) => console.log('on select', a, b, c)}
            fieldsToPopulate={['zipCode', 'city', 'state', 'addressLine2']}
          />
        </Column>
      </Row>
      <Row>
        <Column>
          <FormikElement
            component={TextInput}
            name="addressLine2"
            label="Address Line 2"
            placeholder="Address Line 2"
            type="text"
            ariaLabel="Address Line 2"
            maxlength={50}
          />
        </Column>
      </Row>

      <Row>
        <Column>
          <FormikElement
            component={TextInput}
            name="zipCode"
            label="ZipCode"
            isZipCode
            fieldsToPopulate={['city', 'state']}
            type="text"
            ariaLabel="zipCode"
            isRequired
            maxlength={5}
          />
        </Column>
      </Row>

      <Row>
        <Column>
          <FormikElement
            name="customZipCode"
            isRequired
            component={TextInput}
            type="custom"
            typeRegex={(v) => {
              return v
                .replace(/\D/g, '')
                .slice(0, 9)
                .replace(/^(\d{5})(\d+)/, '$1-$2')
            }}
            validate={(v) => (RegExp('^\\d{5}(-\\d{4})?$').test(v) ? false : 'Some error')}
            placeholder="Please enter a zipcode (e.g.: 01725-8767)"
            showCloseBtn={false}
            showEdit={false}
            isDecimal={false}
            maxLength={10}
          />
        </Column>
      </Row>

      <Row>
        <Column>
          <FormikElement
            component={TextInput}
            name="city"
            label="City"
            hint="Enter City"
            ariaLabel="City"
            isRequired
            type="text"
          />
        </Column>
      </Row>
      <Row
        style={{ width: '-webkit-fill-available' }}
      >
        <Column>
          <FormikElement
            name="state"
            label="State"
            isRequired
            component={Dropdown}
            ariaLabel="Dropdown"
            width="-webkit-fill-available"
            options={states}
            customCSS={{ width: '-webkit-fill-available' }}
          />
        </Column>
      </Row>

      <Row>
        <Column>
          <FormikElement
            name="isChecked"
            component={CheckBox}
            isChecked
            label="Checkbox"
            ariaLabel="Checkbox"
            onChange={() => {}}
          />
        </Column>
      </Row>

      <Row>
        <Column>
          <FormikElement
            name="textArea"
            component={TextArea}
            label="Description"
            validateOnChange
            placeholder="Description"
            ariaLabel="textArea"
            isRequired
          />
        </Column>
      </Row>
      <Row>
        <Column>
          <FormikElement
            name="sortBy"
            component={Dropdown}
            label="Sort By"
            defaultValue="Case1"
            ariaLabel="dropdown"
            options={list}
          />
        </Column>
      </Row>
      <Row>
        <Column>
          <FormikElement
            name="number"
            component={TextInput}
            label="Number"
            type="number"
            maxLength={5}
          />
        </Column>
      </Row>
      <Row>
        <Column>
          <FormikElement
            name="toggle"
            component={Toggle}
            label="Toggle"
            ariaLabel="Toggle"
            onChange={(e, value) => {
              console.log('value', value)
            }}
          >
            <Toggle.Button />
            <Toggle.Text>
              text
            </Toggle.Text>
          </FormikElement>
        </Column>
      </Row>
    </FormikWrapper>
  )
}

export const Base = FormikStory.bind({})
