export const LinearThermometerDocs = `The linear thermometer is responsive to the container it is placed in and is fluid width. The Linear Thermometer is a compound component. It has 4 sub components StartLabel, MainLabel, EndLabel and LinearCapLabel.

## Required Subcomponents
 - MainLabel

## Optional Subcomponents
 - StartLabel
 - EndLabel 
 - LinearCapLabel

## Base LinearThermometer Example -
\`\`\`
<LinearThermometer
    amount={24}
    total={100}
    {...args}
  ><LinearThermometer.MainLabel /></LinearThermometer>

\`\`\`

## LinearThermometer with Labels Example - 
\`\`\`
 const label = 'Linear Thermometer'
 const beginText = '0'
 const endText = '99'
 const capText = '$100'
 
 <LinearThermometer
    amount={24}
    total={100}
    {...args}
  >
    <LinearThermometer.StartLabel>{label}</LinearThermometer.StartLabel>
    <LinearThermometer.MainLabel>
      <LinearThermometer.LinearCapLabel>{capText}</LinearThermometer.LinearCapLabel>
    </LinearThermometer.MainLabel>
    <LinearThermometer.EndLabel>
      <div>{beginText}</div>
      <div>{endText}</div>
    </LinearThermometer.EndLabel>
  </LinearThermometer>

\`\`\`
`
