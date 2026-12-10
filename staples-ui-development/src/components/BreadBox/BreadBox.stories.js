import React, { useState, useEffect } from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { BreadBox } from './BreadBox'
import { BreadDocs } from './BreadBox.docs'

export default {
  title: 'Components/Forms/BreadBox',
  component: BreadBox,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.breadBox,
    },
    docs: {
      description: {
        component: BreadDocs,
      },
    },
    backgrounds: {
      default: 'gray',
    },
  },
  argTypes: {
    data: {
      table: { category: 'Props' },
      description: 'we need to pass data props as a object',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    id: {
      table: { category: 'Markup' },
      description: 'optional id',
    },
    clearAllHandler: {
      table: { category: 'Callback' },
      description: 'clearAllHandler is callback function to clear all the breadbox',
      action: 'clear button clicked',
    },
    handleOptionClick: {
      table: { category: 'Callback' },
      description: '(function) callback upon clicking breadbox which returns the parameters of the event(e), value, type and id from the data prop.',
      action: 'breadbox clicked and callback fired',
    },
    ariaLabel: {
      table: { category: 'Attributes' },
      description: 'It represent ariaLabel of breadbox',
    },
    height: {
      table: { category: 'Appearance' },
      description: 'Set the inline height for breadbox. Height props allow numbers only',
    },
  },
}

const breadData = [
  {
    type: 'brand',
    breadItems: [
      {
        value: 'HP',
        ariaLabel: 'HP',
        id: 1,
      },
      {
        value: 'TRU Red (59)',
        ariaLabel: 'TRU Red (59)',
        id: 2,
      },
      {
        value: 'Brother',
        ariaLabel: 'Brother',
        id: 3,
      },
      {
        value: 'Dell',
        ariaLabel: 'Dell',
        id: 4,
      },
      {
        value: 'Lenova',
        ariaLabel: 'Lenova',
        id: 5,
      },
      {
        value: 'Sony',
        ariaLabel: 'Sony',
        id: 6,
      },
      {
        value: 'iBall',
        ariaLabel: 'iBall',
        id: 7,
      },
    ],
  },
  {
    type: 'environment',
    breadItems: [
      {
        value: 'Any Eco Feature',
        ariaLabel: 'Any Eco Feature',
        id: 8,
      },
      {
        value: 'TRU Orange (59)',
        ariaLabel: 'TRU Orange (59)',
        id: 9,
      },
      {
        value: 'Brother',
        ariaLabel: 'Brother',
        id: 10,
      },
      {
        value: 'Dell',
        ariaLabel: 'Dell',
        id: 11,
      },
    ],
  },
  {
    type: 'rating',
    breadItems: [
      {
        value: 'Rating 10',
        ariaLabel: 'Rating 10',
        id: 12,
      },
      {
        value: 'Rating 40',
        ariaLabel: 'Rating 40',
        id: 13,
      },
    ],
  },
]

const breadboxItem = [
  {
    type: 'testing',
    breadItems: [
      {
        value: 'Rating 10',
        ariaLabel: 'Rating 10',
        id: 12,
      },
      {
        value: 'Rating 40',
        ariaLabel: 'Rating 40',
        id: 13,
      },
    ],
  },
]

const BreadBoxStoryDemo = (args) => {
  const [data, setData] = useState([])

  useEffect(() => {
    setData(breadData)
  }, [])

  const handleOptionClick = (e, value, type, itemId) => {
    const newData = data.map((sec) => ({
      ...sec,
      breadItems: sec.breadItems.filter(({ id }) => id !== itemId),
    }))

    setData(newData)
  }

  const clearAllHandler = () => {
    setData([])
  }
  return (
    <>
      <BreadBox
        {...args}
        data={data}
        handleOptionClick={handleOptionClick}
        clearAllHandler={clearAllHandler}
        ariaLabel="Applied filters"
      />
      <button
        type="button"
        onClick={() => setData(breadData)}
      >
        Reset BreadBox
      </button>
    </>
  )
}

const BreadBoxStory = (args) => (
  <BreadBoxStoryDemo
    {...args}
  />
)

export const Base = BreadBoxStory.bind({})

const BreadBoxAddItemsDemo = (args) => {
  const [data, setData] = useState([])

  useEffect(() => {
    setData(breadboxItem)
  }, [])

  const handleOptionClick = (e, value, type, itemId) => {
    const newData = data.map((sec) => ({
      ...sec,
      breadItems: sec.breadItems.filter(({ id }) => id !== itemId),
    }))

    setData(newData)
  }

  const clearAllHandler = () => {
    setData([])
  }
  const addNewData = () => {
    const datat = data.map((item) => ({
      type: item.type,
      breadItems: [
        ...item.breadItems,
        {
          value: Math.floor(Math.random() * 100 + 1),
          ariaLabel: 'Rating 40',
          id: Math.floor(Math.random() * 100 + 1),
        },
      ],
    }))
    setData(datat)
  }

  return (
    <>
      <button
        type="button"
        onClick={addNewData}
        style={{ marginBottom: '15px' }}
      >
        Add Item
      </button>
      <BreadBox
        {...args}
        data={data}
        handleOptionClick={handleOptionClick}
        clearAllHandler={clearAllHandler}
        ariaLabel="Applied filters"
      />
      <button
        type="button"
        onClick={() => setData(breadboxItem)}
      >
        Reset BreadBox
      </button>
    </>
  )
}

const BreadBoxAddItems = (args) => (
  <BreadBoxAddItemsDemo
    {...args}
  />
)

export const AddItemsInBreadBox = BreadBoxAddItems.bind({})

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.breadbox.id}
/>
