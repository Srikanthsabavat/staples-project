/* eslint-disable no-unused-vars */
/* eslint-disable no-console */
import React, { useState, useRef } from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import AccountIcon from '../../icons/account'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { VisualFilter } from './VisualFilter'
import { docs, code } from './VisualFilter.docs'
import { Item } from './VisualItem'

// import { Icon } from '../Icon/Icon'

export default {
  title: 'Components/Carousels/VisualFilter',
  component: VisualFilter,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  subcomponents: { Item },
  argTypes: {
    // ─── Main Component Props ──────────────────────────────────────
    customCSS: {
      table: { category: 'Main Component' },
      description: 'Custom CSS for styling the main component container.',
    },
    carouselProps: {
      table: { category: 'Main Component' },
      description: 'Props passed to the Carousel subcomponent for advanced customization.',
    },

    // ─── Sub-Component (Child) Props ──────────────────────────────────
    children: {
      table: { category: 'Sub-Component' },
      description: 'Contains the media for each child item. Typically supports image and icon types.',
      control: { type: 'object' },
      defaultValue: [],
    },
    onClickHandler: {
      table: { category: 'Sub-Component' },
      description: 'Arguments(selected, id, event).  Selected is now always true as filter is not toggled.',
      control: { type: 'function' },
      defaultValue: ({ ...args }) => console.log('click', args),
    },
    mediaType: {
      table: { category: 'Sub-Component' },
      description: 'Specifies the media type (e.g., "image" or "icon") for child items.',
      control: { type: 'select' },
      options: ['icon', 'image'],
      defaultValue: 'image',
    },

    bleed: {
      table: { category: 'Sub-Component' },
      description: 'When enabled, the image section bleeds to the edge by removing default padding.',
    },
    border: {
      table: { category: 'Sub-Component' },
      description: 'Controls whether a border is displayed around the tile.',
    },
    orientation: {
      table: { category: 'Sub-Component' },
      description: 'Determines the orientation of the tile (vertical or horizontal).',
    },
    background: {
      table: { category: 'Sub-Component' },
      description: 'If true, the image is rendered as a background for the label, with bleed automatically enabled.',
    },
    iconColor: {
      table: { category: 'Sub-Component' },
      description: 'These will map to a staples-ui defined color and dual tone backdrop.',
    },
    iconName: {
      table: { category: 'Sub-Component' },
      description: 'Deprecated legacy icon name. Use icon instead.',
    },
    icon: {
      control: false,
      table: { category: 'Sub-Component' },
      description: 'Direct icon component. Takes precedence over iconName and receives VisualFilter color and size.',
    },
    iconDualTone: {
      table: { category: 'Sub-Component' },
      description: 'Displays a backdrop behind an icon.  color is mapped by stpales-ui dependant on iconColor.',
    },
    retainAspectRatio: {
      table: { category: 'Sub-Component' },
      description: 'Preserving aspect ratio will change the html, the imag will be removed and values like srcc and alt text stripped out and added to css and aria label.',
    },

    id: {
      table: { category: 'Sub-Component' },
      description: 'A unique identifier for each child item.',
      control: { type: 'text' },
      defaultValue: '',
    },
    labelCSS: {
      table: { category: 'Sub-Component' },
      description: 'Custom CSS for styling the label on child items.',
      control: { type: 'text' },
      defaultValue: '',
    },
    label: {
      table: { category: 'Sub-Component' },
      description: 'The text label displayed on each child item.',
      control: { type: 'text' },
      defaultValue: 'Default Label',
    },
    ariaLabel: {
      table: { category: 'Sub-Component' },
      description: 'If not set we will default to label.',
      control: { type: 'text' },
      defaultValue: 'This is a button and or link that does things.',
    },

    // ─── Deprecated Props ───────────────────────────────────────────
    variant: {
      table: { category: 'Deprecated' },
      description: 'Deprecated: Previously used to control hover effects. Only one hover effect is now supported.',
    },
    touch: {
      table: { category: 'Deprecated' },
      description: 'Deprecated: Functionality now managed via `carouselProps`.',
    },
    isSelected: {
      table: { category: 'Deprecated' },
      description: 'Deprecated: Previously used to indicate the selected state by underlining the filter.',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.visualFilter,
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
}

const visualFilterIconData = [
  {
    id: 5,
    labelText: 'red',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
    icon: AccountIcon,
    iconColor: 'red',

    border: true,
    orientation: 'vertical',
    background: false,
    retainAspectRatio: true,
    iconDualTone: true,
  },
  {
    id: 5,
    labelText: 'blue',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
    icon: AccountIcon,
    iconColor: 'blue',

    border: true,
    orientation: 'vertical',
    background: false,
    retainAspectRatio: true,
    iconDualTone: false,
  },
  {
    id: 5,
    labelText: 'green',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
    icon: AccountIcon,
    iconColor: 'green',

    border: false,
    orientation: 'vertical',
    background: false,
    retainAspectRatio: true,
    iconDualTone: true,
  },
  {
    id: 5,
    labelText: 'orange',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
    icon: AccountIcon,
    iconColor: 'orange',

    border: true,
    orientation: 'horizontal',
    background: false,
    retainAspectRatio: true,
    iconDualTone: false,
  },
  {
    id: 5,
    labelText: 'black',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
    icon: AccountIcon,
    iconColor: 'black',

    border: true,
    orientation: 'vertical',
    background: CSSViewTransitionRule,
    retainAspectRatio: true,
    iconDualTone: true,
  },
  {
    id: 5,
    labelText: 'pink',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
    icon: AccountIcon,
    iconColor: 'pink',

    border: true,
    orientation: 'vertical',
    background: false,
    retainAspectRatio: false,
    iconDualTone: false,
  },
]

const visualFilterData = [
  {
    id: 1,
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp118647834_sc7?wid=80&hei=80',
    labelText: '11 Reams',
    callBackFunc: function () {
      return console.log('only callback function')
    },
    // border: true,
    // bleed: true,
    // orientation: 'vertical',
    // background: true,
    // retainAspectRatio: true,
    // iconName: 'account',
    // iconColor: 'blue'
  },
  {
    id: 2,
    src: 'https://www.staples-3p.com/s7/is/image/Staples/s1205855_sc7.png',
    labelText: '13 characters',
    // url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
    callBackFunc: function () {
      return console.log('callback function with url')
    },
    // border: true,
    // bleed: true,
    // orientation: 'vertical',
    // background: true,
    // retainAspectRatio: true,
    // iconName: 'account',
    // iconColor: 'blue'
  },
  {
    id: 3,
    src: 'https://www.staples-3p.com/s7/is/image/Staples/s1205834_sc7.png',
    labelText: '26 characters26 characters',
    url: '',
    callBackFunc: function () {
      return console.log('callback function with empty url pass')
    },
  },
  {
    id: 4,
    src: 'https://www.staples-3p.com/s7/is/image/Staples/s1205812_sc7.png',
    labelText: '39 characters39 characters39 characters',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
  },
  {
    id: 5,
    // src: 'https://www.staples-3p.com/s7/is/image/Staples/s1207955_sc7.png',
    labelText: 'a a a a a a a a a a a a aa ',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
    icon: AccountIcon,
    iconColor: 'red',
  },
  {
    id: 'no-image-source',
    labelText: 'No image source',
    mediaType: 'image',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
  },
  {
    id: 6,
    src: 'https://www.staples-3p.com/s7/is/image/Staples/s1205955_sc7.png',
    labelText: '66 Reams',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
  },
  {
    id: 7,
    src: 'https://www.staples-3p.com/s7/is/image/Staples/s1305855_sc7.png',
    labelText: '77 Reams',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
  },
  {
    id: 8,
    src: 'https://www.staples-3p.com/s7/is/image/Staples/s1205555_sc7.png',
    labelText: '88 Reams',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
  },
  {
    id: 9,
    src: 'https://www.staples-3p.com/s7/is/image/Staples/s1205655_sc7.png',
    labelText: '99 Reams',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
  },
  {
    id: 10,
    src: 'https://www.staples-3p.com/s7/is/image/Staples/s1205811_sc7.png',
    labelText: '10 Reams',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
  },
  {
    id: 11,
    src: 'https://www.staples-3p.com/s7/is/image/Staples/s1205835_sc7.png',
    labelText: '110 Reams',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
  },
  {
    id: 12,
    src: 'https://www.staples-3p.com/s7/is/image/Staples/s1205890_sc7.png',
    labelText: '120 Reams',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
  },
  {
    id: 13,
    src: 'https://www.staples-3p.com/s7/is/image/Staples/s1205833_sc7.png',
    labelText: '130 Reams',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
  },
  {
    id: 14,
    src: 'https://www.staples-3p.com/s7/is/image/Staples/s1205812_sc7.png',
    labelText: '140 Reams',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
  },
  {
    id: 15,
    src: 'https://www.staples-3p.com/s7/is/image/Staples/s1205895_sc7.png',
    labelText: '150 Reams',
    url: '/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true',
  },
]

const VisualFilterStoryDemo = (args) => {
  const [isSelected, setIsSelected] = useState({})

  const updateSelection = (key, value) => {
    setIsSelected((prevState) => ({
      ...prevState,
      [key]: value,
    }))
  }

  return (
    <VisualFilter
      {...args}
    >
      {visualFilterData.map((item, index) =>
        index < 7 ? (
          <VisualFilter.Item
            key={item.id || index}
            {...item}
            label={item.labelText}
            onClickHandler={() => updateSelection(index, !isSelected[index])}
            isSelected={isSelected[index]}
            id={`${index}`}
            url={item.url ?? ''}
            mediaType={item.mediaType ?? (item.src ? 'image' : 'icon')}
          >
            {false}
            {item.src ? (
              <img
                src={item.src}
                alt={item.label}
              />
            ) : null}
            {true}
          </VisualFilter.Item>
        ) : null
      )}
    </VisualFilter>
  )
}

const VisualFilterStory = (args) => (
  <VisualFilterStoryDemo
    {...args}
  />
)

export const Base = VisualFilterStory.bind({})

Base.args = {
  border: true,
  bleed: false,
  orientation: 'vertical',
  background: false,
  retainAspectRatio: false,
  carouselProps: {
    customCSS: 'background: white;',
  },
}

const VisualFilterIconStoryDemo = (args) => {
  const [isSelected, setIsSelected] = useState({})

  const updateSelection = (key, value) => {
    setIsSelected((prevState) => ({
      ...prevState,
      [key]: value,
    }))
  }

  return (
    <VisualFilter
      {...args}
    >
      {visualFilterIconData.map((item, index) =>
        index < 6 ? (
          <VisualFilter.Item
            key={item.id || index}
            {...item}
            label={item.labelText}
            onClickHandler={() => updateSelection(index, !isSelected[index])}
            isSelected={isSelected[index]}
            id={`${index}`}
            url={item.url ?? ''}
            mediaType={item.src ? 'image' : 'icon'}
          >
            {item.src ? (
              <img
                src={item.src}
                alt={item.label}
              />
            ) : null}
          </VisualFilter.Item>
        ) : null
      )}
    </VisualFilter>
  )
}

const VisualFilterIconStory = (args) => (
  <VisualFilterIconStoryDemo
    {...args}
  />
)

export const IconBase = VisualFilterIconStory.bind({})

IconBase.args = {
  border: true,
  bleed: false,
  orientation: 'vertical',
  background: false,
  retainAspectRatio: true,
  carouselProps: {
    customCSS: 'background: white;',
  },
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.visualfilter.id}
/>

/************************************************************************ */
/*                    STORY GENERATOR                                   */
/*********************************************************************** */

const generate = true

// Function to generate source code for static story exports with serialized prop names
const storySourceGenerator = (config, componentName) => {
  if (!generate) {
    return ''
  }
  const combinations = []
  const propNames = Object.keys(config)

  // Recursively build all combinations of prop values
  const generateCombination = (current = {}, index = 0) => {
    if (index === propNames.length) {
      combinations.push({ ...current })
      return
    }
    const key = propNames[index]
    config[key].forEach((value) => {
      generateCombination({ ...current, [key]: value }, index + 1)
    })
  }
  generateCombination()

  let sourceCode = ''
  let counter = 0

  combinations.forEach((props) => {
    const readableProps = Object.entries(props)
      .map(([key, value]) => `${key}: ${value}`)
      .join(', ')
    const argsCode = JSON.stringify(props, null, 2)

    const varName = `Story_${counter}`
    counter++

    sourceCode += `
export const ${varName} = {
  args: ${argsCode},
  name: "${varName}__${readableProps}",
  render: (args) => <${componentName} {...args} />,
};
`
  })

  return sourceCode
}

const config = {
  background: [true, false],
  orientation: ['vertical', 'horizontal'],
  bleed: [true, false],
  retainAspectRatio: [true, false],
  iconDualTone: [true],
  border: [false],
}

const generatedSource = storySourceGenerator(config, 'VisualFilterStory')

const AutoGeneratedStoriesSourceCodeSnippetDemo = () => {
  const codeRef = useRef(null)

  const handleCopy = () => {
    if (codeRef.current) {
      navigator.clipboard
        .writeText(codeRef.current.innerText)
        .then(() => {
          alert('Copied to clipboard!')
        })
        .catch((err) => {
          console.error('Failed to copy: ', err)
        })
    }
  }

  return generate ? (
    <div
      style={{ position: 'relative', display: 'inline-block', width: '100%' }}
    >
      <button
        onClick={handleCopy}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: '#007bff',
          color: '#fff',
          border: 'none',
          padding: '5px 10px',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Copy
      </button>
      <pre
        style={{ background: '#f6f8fa', padding: '1em', borderRadius: '4px', height: '100px' }}
      >
        <code
          ref={codeRef}
        >
          {generatedSource}
        </code>
      </pre>
    </div>
  ) : (
    'Local Developer feature: Enable generator by setting generate to true'
  )
}

export const AutoGeneratedStoriesSourceCodeSnippet = (args) => (
  <AutoGeneratedStoriesSourceCodeSnippetDemo
    {...args}
  />
)

/************************************************************************ */
/*                    GENERATED STORIES                                   */
/*********************************************************************** */

export const Story_0 = {
  args: {
    background: true,
    orientation: 'vertical',
    bleed: true,
    retainAspectRatio: true,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_0__background: true, orientation: vertical, bleed: true, retainAspectRatio: true, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_1 = {
  args: {
    background: true,
    orientation: 'vertical',
    bleed: true,
    retainAspectRatio: false,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_1__background: true, orientation: vertical, bleed: true, retainAspectRatio: false, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_2 = {
  args: {
    background: true,
    orientation: 'vertical',
    bleed: false,
    retainAspectRatio: true,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_2__background: true, orientation: vertical, bleed: false, retainAspectRatio: true, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_3 = {
  args: {
    background: true,
    orientation: 'vertical',
    bleed: false,
    retainAspectRatio: false,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_3__background: true, orientation: vertical, bleed: false, retainAspectRatio: false, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_4 = {
  args: {
    background: true,
    orientation: 'horizontal',
    bleed: true,
    retainAspectRatio: true,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_4__background: true, orientation: horizontal, bleed: true, retainAspectRatio: true, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_5 = {
  args: {
    background: true,
    orientation: 'horizontal',
    bleed: true,
    retainAspectRatio: false,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_5__background: true, orientation: horizontal, bleed: true, retainAspectRatio: false, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_6 = {
  args: {
    background: true,
    orientation: 'horizontal',
    bleed: false,
    retainAspectRatio: true,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_6__background: true, orientation: horizontal, bleed: false, retainAspectRatio: true, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_7 = {
  args: {
    background: true,
    orientation: 'horizontal',
    bleed: false,
    retainAspectRatio: false,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_7__background: true, orientation: horizontal, bleed: false, retainAspectRatio: false, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_8 = {
  args: {
    background: false,
    orientation: 'vertical',
    bleed: true,
    retainAspectRatio: true,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_8__background: false, orientation: vertical, bleed: true, retainAspectRatio: true, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_9 = {
  args: {
    background: false,
    orientation: 'vertical',
    bleed: true,
    retainAspectRatio: false,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_9__background: false, orientation: vertical, bleed: true, retainAspectRatio: false, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_10 = {
  args: {
    background: false,
    orientation: 'vertical',
    bleed: false,
    retainAspectRatio: true,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_10__background: false, orientation: vertical, bleed: false, retainAspectRatio: true, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_11 = {
  args: {
    background: false,
    orientation: 'vertical',
    bleed: false,
    retainAspectRatio: false,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_11__background: false, orientation: vertical, bleed: false, retainAspectRatio: false, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_12 = {
  args: {
    background: false,
    orientation: 'horizontal',
    bleed: true,
    retainAspectRatio: true,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_12__background: false, orientation: horizontal, bleed: true, retainAspectRatio: true, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_13 = {
  args: {
    background: false,
    orientation: 'horizontal',
    bleed: true,
    retainAspectRatio: false,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_13__background: false, orientation: horizontal, bleed: true, retainAspectRatio: false, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_14 = {
  args: {
    background: false,
    orientation: 'horizontal',
    bleed: false,
    retainAspectRatio: true,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_14__background: false, orientation: horizontal, bleed: false, retainAspectRatio: true, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}

export const Story_15 = {
  args: {
    background: false,
    orientation: 'horizontal',
    bleed: false,
    retainAspectRatio: false,
    iconDualTone: true,
    border: false,
  },
  name: 'Story_15__background: false, orientation: horizontal, bleed: false, retainAspectRatio: false, iconDualTone: true, border: false',
  render: (args) => <VisualFilterStory
    {...args}
  />,
}
