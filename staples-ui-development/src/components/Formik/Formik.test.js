import { render, fireEvent, screen, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import usePlacesService from 'react-google-autocomplete/lib/usePlacesAutocompleteService'
import renderer from 'react-test-renderer'
import { MAPAPIKEY } from '../../utility/helpers'
import { Button } from '../Button/Button'
import { Dropdown } from '../Dropdown/Dropdown'
import { TextInput } from '../TextInput/TextInput'
import { FormikElement } from './FormikElement'
import { FormikWrapper } from './FormikWrapper'

jest.mock('react-google-autocomplete/lib/usePlacesAutocompleteService')
jest.setTimeout(20000)

const initialValues = {
  name: '',
  email: '',
}
const defaultProps = { dropDownType: 'standard' }
const list = ['Test1', 'Case1', 'Test2', 'Case2']

describe('Formik', () => {
  beforeEach(() => {
    usePlacesService.mockReturnValue({})
    window.HTMLElement.prototype.scrollIntoView = jest.fn()
    window.HTMLElement.prototype.scrollIntoView = jest.fn()
    window.HTMLElement.prototype.scrollIntoView = jest.fn()
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  test('axe-core: Formik', async () => {
    const { container } = render(componentTemplate)

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  test('Renders the form with initial value and handle some operation', async () => {
    const user = userEvent.setup()
    render(componentTemplate)

    // Use screen.getByTestId after render
    const nameInput = screen.getByTestId('name-data-test')
    const emailInput = screen.getByTestId('email-data-test')
    const zipInput = screen.getByTestId('zip-code-data-test')

    await act(async () => {
      await user.type(nameInput, 'hello world')
    })
    act(() => {
      fireEvent.blur(nameInput) // Use blur instead of focusOut
    })
    await act(async () => {
      await user.type(emailInput, 'danVi00@staples.com')
    })
    await act(async () => {
      await user.type(zipInput, '123456')
    })

    expect(nameInput).toHaveValue('hello world')
    expect(emailInput).toHaveValue('danVi00@staples.com')
    expect(zipInput).toHaveValue('123456')
  })

  it('FormikWrapper rendered matching snapshot', () => {
    const component = renderer.create(componentTemplate)
    expect(component.toJSON()).toMatchSnapshot()
  })

  test('functional: loads Google Maps API hook for zip code auto-population', () => {
    render(componentTemplate)

    expect(usePlacesService).toHaveBeenCalledWith({
      apiKey: MAPAPIKEY,
    })
  })
  test('functional: cleans dropdown object values before sending them to Formik and callbacks', () => {
    const onChange = jest.fn()
    const dropdownOptions = [
      {
        text: 'Clean me',
        value: ' clean‌ ',
      },
    ]
    render(
      <FormikWrapper initialValues={{ choice: '' }}>
        <FormikElement
          name="choice"
          component={Dropdown}
          ariaLabel="choice"
          options={dropdownOptions}
          onChange={onChange}
        />
      </FormikWrapper>
    )

    fireEvent.click(screen.getByRole('button'))
    fireEvent.click(screen.getByRole('option', { name: 'Clean me' }))

    expect(onChange).toHaveBeenCalledWith(expect.anything(), 'clean')
  })
  test('functional: cleans dropdown object values before sending them to Formik and callbacks', () => {
    const onChange = jest.fn()
    const dropdownOptions = [
      {
        text: 'Clean me',
        value: ' clean‌ ',
      },
    ]
    render(
      <FormikWrapper initialValues={{ choice: '' }}>
        <FormikElement
          name="choice"
          component={Dropdown}
          ariaLabel="choice"
          options={dropdownOptions}
          onChange={onChange}
        />
      </FormikWrapper>
    )

    fireEvent.click(screen.getByRole('button'))
    fireEvent.click(screen.getByRole('option', { name: 'Clean me' }))

    expect(onChange).toHaveBeenCalledWith(expect.anything(), 'clean')
  })
  test('functional: cleans dropdown object values before sending them to Formik and callbacks', () => {
    const onChange = jest.fn()
    const dropdownOptions = [
      {
        text: 'Clean me',
        value: ' clean‌ ',
      },
    ]
    render(
      <FormikWrapper initialValues={{ choice: '' }}>
        <FormikElement
          name="choice"
          component={Dropdown}
          ariaLabel="choice"
          options={dropdownOptions}
          onChange={onChange}
        />
      </FormikWrapper>
    )

    fireEvent.click(screen.getByRole('button'))
    fireEvent.click(screen.getByRole('option', { name: 'Clean me' }))

    expect(onChange).toHaveBeenCalledWith(expect.anything(), 'clean')
  })
})

const componentTemplate = (
  <FormikWrapper
    initialValues={initialValues}
    onSubmit={jest.fn()}
    footerContent={{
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
          },
        },
      ],
    }}
  >
    <FormikElement
      name="name"
      component={TextInput}
      type="text"
      ariaLabel="name"
      data-testid="name-data-test"
      id="test-name"
      isRequired
    />
    <FormikElement
      name="email"
      component={TextInput}
      type="email"
      ariaLabel="email"
      data-testid="email-data-test"
      id="test-email"
    />
    <FormikElement
      component={TextInput}
      name="zipCode"
      label="ZipCode"
      isZipCode={true}
      fieldsToPopulate={['city', 'state']}
      type="text"
      ariaLabel="zipCode"
      maxlength={5}
      id="test-zip"
      data-testid="zip-code-data-test"
    />
    <FormikElement
      name="custom"
      component={TextInput}
      type="custom"
      typeRegex={(v) => {
              return v
                .replace(/\D/g, '')
                .slice(0, 9)
                .replace(/^(\d{5})(\d+)/, '$1-$2')}
            }
      placeholder="Please enter a zipcode (e.g.: 01725-8767)"
      showCloseBtn={false}
      showEdit={false}
      isDecimal={false}
      id="test-zip2"
      maxLength={10}
    />
    <FormikElement
      name="sortBy"
      component={Dropdown}
      label="Sort By"
      defaultValue="Case1"
      ariaLabel="dropdown"
      options={list}
      onSelect={jest.fn()}
      data-testid="sort-data-test"
      id="test-sort"
      {...defaultProps}
    />
  </FormikWrapper>
)
