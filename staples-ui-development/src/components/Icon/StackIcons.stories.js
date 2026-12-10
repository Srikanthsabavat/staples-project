import React from 'react'
import AutorestockLogoBottomIcon from '../../icons/autorestock-logo-bottom'
import AutorestockLogoTopIcon from '../../icons/autorestock-logo-top'
import { StackIcons } from './StackIcons'

export default {
  title: 'Components/Icons/StackIcons',
  component: StackIcons,
  tags: ['autodocs', 'stable'],
  argTypes: {
    children: {
      description: 'Direct icon elements to layer. Later children appear on top; sizes may differ.',
    },
    size: {
      description: 'Optional stack size. Defaults to the first child icon size.',
    },
    customCSS: {
      description: 'Custom CSS applied to the stack container.',
    },
  },
  parameters: {
    docs: {
      description: {
        component: 'Direct-import replacement for custom-child DoubleIcon usage. Layers direct icon modules without loading the legacy icon registry; child icons may use different sizes.',
      },
    },
  },
}

export const Base = () => <StackIcons>
  <AutorestockLogoTopIcon
    color="brand_staples_blue"
    size={50}
  />
  <AutorestockLogoBottomIcon
    color="color_red_600"
    size={42}
  />
</StackIcons>
