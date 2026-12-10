export const FormikExample = `

## Formik Components
- FormikWrapper - acts as integration for formik framework with our custom input components, focus on first element (depends on first property of initial values) after rendering the form and first error field upon submit. 
- FormikElement - is used to wrap the input fields like TextInput, TextArea, Radio, CheckBox, Dropdown & LocationSearchInput.

## Formik Example -
\`\`\`
 const initialValues = {
  firstName: 'working',
  textArea: 'testing',
  isChecked: true,
  location: '',
  email: '',
  phone: '',
  sortBy: '',
  zipCode:'',
  city: '',
  state: '',
  password: ''
}

const onSubmit = (values) => {
  console.log(JSON.stringify(values, null, 2))
}

const validateForInvliadChars = value => {
  let error
  if (hasInvalidCharacters(value)) {
    error = 'Only special characters like hyphen, period, single quote, space are allowed'
  }
  return error
}

const validate = (value) => {
  let error
  if (!value) {
    error = 'Passed Required'
  }
  return error
}

const list = ['Test1', 'Case1', 'Test2', 'Case2']

const FormikStory = (args) => (
  <FormikWrapper
    {...args}
    initialValues={initialValues}
    onSubmit={onSubmit}
    disableSubmit
    footerContent={{
      style: { float: 'right' },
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
              console.log('Working!!!!')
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
          ariaLabel="first name aria label"
          validate={validateForInvliadChars}
        />
      </Column>
    </Row>

     <Row>
      <Column>
        <FormikElement
          name="showEdit"
          component={TextInput}
          label="Show Edit"
          placeholder="First Name"
          isRequired
          showEdit={edit}
          onChange={() => setEdit(!edit)}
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
          ariaLabel="email aria label"
          validateOnChange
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
          ariaLabel="phone aria label"
          validateOnChange
          type="phone"
        />
      </Column>
    </Row>
    <Row>
      <Column>
        <FormikElement
          name="location"
          component={LocationSearchInput}
          label="Location"
          placeholder="Location"
          validate={validate}
          isRequired
          isFullZipCode
          ariaLabel="location aria label"
          fieldsToPopulate={['zipCode', 'city', 'state']}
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
          ariaLabel="zipCode aria label"
          fieldsToPopulate={['city', 'state']}
          type="text"
          isRequired
          maxlength={5} />
      </Column>
    </Row>

    <Row>
      <Column>
        <FormikElement
          name="custom"
          component={TextInput}
          type="custom"
          typeRegex={(v) => {
              return v
                .replace(/\D/g, '')             
                .slice(0, 9)                    
                .replace(/^(\d{5})(\d+)/, '$1-$2');}
            }
          placeholder="Please enter a zipcode (e.g.: 01725-8767)"
          showCloseBtn={false}
          showEdit={false}
          isDecimal={false}
          maxLength={10} />
      </Column>
    </Row>

    <Row>
      <Column>
        <FormikElement
          component={TextInput}
          name="city" label="City"
          hint="Enter City"
          isRequired
          ariaLabel="City aria label"
          type="text" />
      </Column>
    </Row>
    <Row>
      <Column>
        <FormikElement
          name="state"
          label="State"
          isRequired
          ariaLabel="Dropdown aria label"
          component={Dropdown}
          options={[
            {
              value: 'AL',
              text: 'ALABAMA'
            },
            {
              value: 'MA',
              text: 'MASSACHUSETTS'
            },
            {
              value: 'MD',
              text: 'MARYLAND'
            },
            {
              value: 'NJ',
              text: 'NEW JERSEY'
            },
            {
              value: 'NH',
              text: 'NEW HAMPSHIRE'
            },
            {
              value: 'WA',
              text: 'WASHINGTON'
            }, {
              value: 'FL',
              text: 'Florida'
            }
          ]} />
      </Column>
    </Row>


    <Row>
      <Column>
        <FormikElement
          name="isChecked"
          component={CheckBox}
          isChecked
          ariaLabel="Checkbox aria label"
          label="Checkbox"
          onChange={() => { }} />
      </Column>
    </Row>
    <Row>
      <Column>
        <FormikElement
          name="textArea"
          component={TextArea}
          label="Description"
          placeholder="Description"
          ariaLabel="textArea aria label"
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
          ariaLabel="Dropdown aria label"
          options={list} />
      </Column>
    </Row>
  </FormikWrapper>

\`\`\`
`
