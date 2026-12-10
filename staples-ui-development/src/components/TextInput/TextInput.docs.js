export const TextInputDocs = `
TextInput component is the input element with 2 variants text or number, It can be used as standalone component as well as in Formik.`

export const TextInputCode = `
    <TextInput
        label="First Name"
        placeholder="Enter your first name"
        onChange=={() => changeFn()}
        clearInput={() => clearFn()}
        searchClickHandler={() => clickSearchBtnFn()}
        value={val}
    />
`
export const TextInputNoOverlapingOnIconCode = `
    <TextInput
        label="Input Field"
        placeholder="Input Field Here"
        onChange=={() => changeFn()}
        clearInput={() => clearFn()}
        searchClickHandler={() => clickSearchBtnFn()}
        value="text"
    />
`

export const TextInputFocusProgramaticallyCode = `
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
        <Button onClickHandler={() => storyRef.current.focus()}>
        Focus on input
        </Button>
    </>
`

export const TextInputCustomRegexSupportCode = `
    <>
        <TextInput
        {...args}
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
        maxLength={10}
        />
    </>
`

export const TextInputWithMaskCode = `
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
`

export const TextInputWithDecimalValueCode = `
   <>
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
  </>`
