import React from 'react'
import styled from 'styled-components'
import { Badge } from '../components/Badge/Badge'
import { Button } from '../components/Button/Button'
import { Card } from '../components/Card/Card'
import { Drawer } from '../components/Drawer/Drawer'
import { Image } from '../components/Image/Image'
import { Quantity } from '../components/Quantity/Quantity'
import { Tooltip } from '../components/Tooltip/Tooltip'
import { LoremIpsum } from '../doc-components/LoremIpsum'
import LgbtqIcon from '../icons/lgbtq'

export const ProductTileExample = (props) => {
  const { url, alt, id } = props
  return (
    <Card padding="sm">
      <TopRow>
        <Badge
          size="sm"
          type="price"
        >
          13% off
        </Badge>
        <Tooltip
          id={`tooltip-${id}`}
          triggerElement={<LgbtqIcon
            size={20}
          />}
        >
          Tooltip Content
        </Tooltip>
      </TopRow>
      <Content>
        <Image
          width="120px"
          height="120px"
          src={url}
          alt={alt}
        />
        <Text>
          <LoremIpsum len={100} />
        </Text>
        <BottomRow>
          <Quantity
            size="sm"
            label=""
          />
          <DrawerExample />
        </BottomRow>
      </Content>
    </Card>
  )
}

export const ProductTileWrapper = (props) => {
  const { children } = props
  return (
    <div style={{ width: '330px' }}>
      <Card padding="sm">
        <TopRow>
          <Badge
            size="sm"
            type="price"
          >
            13% off
          </Badge>
          <Tooltip
            id={'tooltip-anything'}
            triggerElement={<LgbtqIcon
              size={20}
            />}
          >
            Tooltip Content
          </Tooltip>
        </TopRow>
        <Content>
          <Image
            width="120px"
            height="120px"
            src={'../assets/thumb1.jpeg'}
            alt={'alt'}
          />
          <Text>
            <LoremIpsum len={100} />
          </Text>
          {children}
          <BottomRow>
            <Quantity
              size="sm"
              label=""
            />
          </BottomRow>
        </Content>
      </Card>
    </div>
  )
}

// Components
export const DrawerExample = () => (
  <Drawer>
    <Drawer.Trigger>
      <Button
        size="sm"
        variant="primary"
      >
        Drawer
      </Button>
    </Drawer.Trigger>
    <Drawer.Content>
      <Drawer.Title>
        <div>Drawer inside a carousel</div>
        <Drawer.Close />
      </Drawer.Title>
      <Drawer.Body>
        <LoremIpsum />
      </Drawer.Body>
    </Drawer.Content>
  </Drawer>
)

// Styles
const Text = styled.div`
  font-size: 12px;
  font-weight: 300;
  height: 48px;
  min-height: 48px;
  letter-spacing: 0;
  line-height: 16px;
  overflow: hidden;
`

const TopRow = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`

const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px;
`

const BottomRow = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-top: 35px;
`
