export const docs = `
  The TextArea component helps to filter the results.
`

export const code = `
  <TextArea
    name= 'Notes',
    placeholder= 'Hint text',
    height= 68,
    maxlength= 100,
    label= 'Notes',
    disabled= false,
    isRequired= false,
 />
`

export const TextAreaUpdateValueCode = `
    <TextArea
      name="Notes"
      placeholder="Hint text"
      height={68}
      maxlength = {100}
      label = "Notes"
      onChange={(e) => {
        setValue("Updated value")
      } }
      value = { value }
    />
`
