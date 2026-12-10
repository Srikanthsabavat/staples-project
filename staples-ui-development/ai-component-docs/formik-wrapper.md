# FormikWrapper

## Import

Import directly from the component module to preserve tree shaking.

```js
import { FormikWrapper } from 'staples-ui/dist/components/Formik/FormikWrapper'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `callbackFnOnErrors` | PropTypes.func | - | Callbacks | Fires when there is an error onSubmit |
| `callbackFnToFormikRef` | PropTypes.func | - | Callbacks | callback function for formik ref called |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, ]).isRequired | - | Markup | All form elements passed as children |
| `customCSS` | PropTypes.string | - | Markup | Used to define customs css to footer elements or buttons. |
| `defineResetOnForm` | PropTypes.bool | - | Props | Boolean to defin reset is within form or not, by default false. |
| `defineSubmitOnForm` | PropTypes.bool | - | Props | Boolean to defin submit is within form or not, by default false. |
| `disableSubmit` | PropTypes.bool | - | Props | Boolean to disable submit  button, by default false. |
| `enableReinitialize` | PropTypes.bool | - | Props | Default is false. Control whether Formik should reset the form if initialValues changes (using deep equality). |
| `focusOnFirstElement` | PropTypes.bool | - | Props | Boolean defines to focus on first element on form or not, default value is true. |
| `focusOnFirstError` | PropTypes.bool | - | Props | Boolean defines to focus on first error element on form or not, default value is true. |
| `footerContent` | PropTypes.shape({ style: PropTypes.object, components: PropTypes.arrayOf( PropTypes.shape({ component: PropTypes.object, btnLabel: PropTypes.string, props: PropTypes.object, }) ), }) | - | Props | Used to pass submit, cancel or reset buttons for a form. |
| `formMethod` | PropTypes.oneOf(['POST', 'GET']) | - | Props | Form method attribute. |
| `initialValues` | PropTypes.object.isRequired | - | Props | Initial vlaues for form elements |
| `onSubmit` | PropTypes.func | - | Callbacks | It gets called when form gets submitted |
| `preventEnterKey` | PropTypes.bool | - | Props | Prevent submitting form by using enter key. |
| `validationSchema` | PropTypes.object | - | Props | Validation schema used to validate the form inputs |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import { Row } from 'staples-ui/dist/components/Grid/Grid'
import { Column } from 'staples-ui/dist/components/Grid/Grid'
import { FormikElement } from 'staples-ui/dist/components/Formik/FormikElement'

<FormikWrapper initialValues={initialValues} onSubmit={onSubmit} disableSubmit footerContent={{
  style: {
    float: 'left'
  },
  components: [{
    component: Button,
    btnLabel: 'Submit',
    type: 'Submit',
    props: {
      id: 'submit',
      title: 'Submit',
      type: 'submit',
      version: 'sparq'
    }
  }, {
    component: Button,
    btnLabel: 'Cancel',
    props: {
      id: 'cancel',
      title: 'Cancel',
      type: 'button',
      version: 'sparq',
      onClickHandler: event => {
        event.preventDefault();
      }
    }
  }]
}}>
      <Row>
        <Column>
          <FormikElement name="firstName" component={TextInput} label="First Name" placeholder="First Name" isRequired ariaLabel="first name" validate={validateForInvliadChars} onBlur={onBlurHandler} />
        </Column>
      </Row>

      <Row>
        <Column>
          <FormikElement name="showEdit" component={TextInput} label="Show Edit" placeholder="Enable/Disables edit icon" isRequired showEdit={true} />
        </Column>
      </Row>

      <Row>
        <Column>
          <FormikElement name="email" component={TextInput} label="Email" placeholder="email@staples.com" isRequired validateOnChange ariaLabel="email" type="email" />
        </Column>
      </Row>
      <Row>
        <Column>
          <FormikElement name="password" component={TextInput} label="Password" isRequired validateOnChange type="password" minLength={3} maxLength={5} />
        </Column>
      </Row>
      <Row>
        <Column>
          <FormikElement name="phone" component={TextInput} label="Phone" placeholder="(508) 820-3020" isRequired validateOnChange ariaLabel="phone" type="phone" />
        </Column>
      </Row>
      <Row>
        <Column>
          <FormikElement name="addressLine1" component={LocationSearchInput} label="Address Line 1" placeholder="Address Line 1" validateOnChange isRequired isFullZipCode ariaLabel="Address Line 1" maxLength={50} onSelect={(a, b, c) => console.log('on select', a, b, c)} fieldsToPopulate={['zipCode', 'city', 'state', 'addressLine2']} />
        </Column>
      </Row>
      <Row>
        <Column>
          <FormikElement component={TextInput} name="addressLine2" label="Address Line 2" placeholder="Address Line 2" type="text" ariaLabel="Address Line 2" maxlength={50} />
        </Column>
      </Row>

      <Row>
        <Column>
          <FormikElement component={TextInput} name="zipCode" label="ZipCode" isZipCode fieldsToPopulate={['city', 'state']} type="text" ariaLabel="zipCode" isRequired maxlength={5} />
        </Column>
      </Row>

      <Row>
        <Column>
          <FormikElement name="customZipCode" isRequired component={TextInput} type="custom" typeRegex={v => {
        return v.replace(/\D/g, '').slice(0, 9).replace(/^(\d{5})(\d+)/, '$1-$2');
      }} validate={v => RegExp('^\\d{5}(-\\d{4})?$').test(v) ? false : 'Some error'} placeholder="Please enter a zipcode (e.g.: 01725-8767)" showCloseBtn={false} showEdit={false} isDecimal={false} maxLength={10} />
        </Column>
      </Row>

      <Row>
        <Column>
          <FormikElement component={TextInput} name="city" label="City" hint="Enter City" ariaLabel="City" isRequired type="text" />
        </Column>
      </Row>
      <Row style={{
    width: '-webkit-fill-available'
  }}>
        <Column>
          <FormikElement name="state" label="State" isRequired component={Dropdown} ariaLabel="Dropdown" width="-webkit-fill-available" options={states} customCSS={{
        width: '-webkit-fill-available'
      }} />
        </Column>
      </Row>

      <Row>
        <Column>
          <FormikElement name="isChecked" component={CheckBox} isChecked label="Checkbox" ariaLabel="Checkbox" onChange={() => {}} />
        </Column>
      </Row>

      <Row>
        <Column>
          <FormikElement name="textArea" component={TextArea} label="Description" validateOnChange placeholder="Description" ariaLabel="textArea" isRequired />
        </Column>
      </Row>
      <Row>
        <Column>
          <FormikElement name="sortBy" component={Dropdown} label="Sort By" defaultValue="Case1" ariaLabel="dropdown" options={list} />
        </Column>
      </Row>
      <Row>
        <Column>
          <FormikElement name="number" component={TextInput} label="Number" type="number" maxLength={5} />
        </Column>
      </Row>
      <Row>
        <Column>
          <FormikElement name="toggle" component={Toggle} label="Toggle" ariaLabel="Toggle" onChange={(e, value) => {
        console.log('value', value);
      }}>
            <Toggle.Button />
            <Toggle.Text>
              text
            </Toggle.Text>
          </FormikElement>
        </Column>
      </Row>
    </FormikWrapper>
```
