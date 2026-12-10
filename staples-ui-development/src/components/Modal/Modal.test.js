
import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Modal } from './Modal'

describe('Modal', () => {
  afterEach(() => {
    cleanup
  })

  it('axe-core: Modal', async () => {
    render(
      <Modal
        showModal
        aria-label="Example modal"
      >
        <span>Modal content</span>
      </Modal>
    )

    const results = await axeCore(document.body, {
      rules: {
        'color-contrast': { enabled: false },
        region: { enabled: false },
      },
    })
    expect(results.violations).toHaveLength(0)
  })

  it('Modal shows up and is visible', () => {
    render(
      <Modal showModal>
        <span>
          Lorem ipsum dolor sit amet, eu duo repudiare definiebas. Eam ad purto
          dolor omittam, vel ne tantas phaedrum, nec fuisset iracundia cu. Sint
          percipit ius ea, id eum laoreet partiendo accusamus. Eos ea quod
          vituperata, ne his modo mollis periculis. Aliquid philosophia vis at,
          eos quando eligendi ex. Mea duis volumus ei, reque minim vis at.
        </span>
      </Modal>
    )
    const modal = screen.getByRole('dialog')
    expect(modal).toBeVisible()
  })

  it('Modal with full screen expected, matching snapshot', () => {
    const component = renderer.create(
      <Modal
        showModal
        fullscreen
      >
        <span>
          Lorem ipsum dolor sit amet, eu duo repudiare definiebas. Eam ad purto
          dolor omittam, vel ne tantas phaedrum, nec fuisset iracundia cu. Sint
          percipit ius ea, id eum laoreet partiendo accusamus. Eos ea quod
          vituperata, ne his modo mollis periculis. Aliquid philosophia vis at,
          eos quando eligendi ex. Mea duis volumus ei, reque minim vis at.
        </span>
      </Modal>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('ada-functional: Escape keyUp hides Modal', () => {
    const callback = jest.fn()
    render(
      <Modal
        showModal
        onClose={callback}
      >
        <span>
          Lorem ipsum dolor sit amet, eu duo repudiare definiebas. Eam ad purto
          dolor omittam, vel ne tantas phaedrum, nec fuisset iracundia cu. Sint
          percipit ius ea, id eum laoreet partiendo accusamus. Eos ea quod
          vituperata, ne his modo mollis periculis. Aliquid philosophia vis at,
          eos quando eligendi ex. Mea duis volumus ei, reque minim vis at.
        </span>
      </Modal>
    )
    const modalBackdrop = screen.getByLabelText('Modal')
    fireEvent.keyUp(modalBackdrop, {
      key: 'Escape',
      keyCode: 27,
    })
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(2)
  })

  it('ada-functional: Escape keyUp does not hide Modal when closeOnBackdropClick is false', () => {
    const callback = jest.fn()
    render(
      <Modal
        showModal
        closeOnBackdropClick={false}
        onClose={callback}
      >
        <span>Modal content</span>
      </Modal>
    )
    const modalBackdrop = screen.getByLabelText('Modal')
    const modal = screen.getByRole('dialog')
    fireEvent.keyUp(modalBackdrop, {
      key: 'Escape',
      keyCode: 27,
    })
    expect(callback).not.toHaveBeenCalled()
    expect(modal).toBeVisible()
  })

  it('Backdrop click hides Modal', () => {
    render(
      <Modal
        showModal
        closeOnBackdropClick
      >
        <span>
          Lorem ipsum dolor sit amet, eu duo repudiare definiebas. Eam ad purto
          dolor omittam, vel ne tantas phaedrum, nec fuisset iracundia cu. Sint
          percipit ius ea, id eum laoreet partiendo accusamus. Eos ea quod
          vituperata, ne his modo mollis periculis. Aliquid philosophia vis at,
          eos quando eligendi ex. Mea duis volumus ei, reque minim vis at.
        </span>
      </Modal>
    )
    const modalBackdrop = screen.getByLabelText('Modal')
    const modal = screen.getByRole('dialog')
    expect(modal).toBeVisible()
    fireEvent.click(modalBackdrop)
    expect(modal).not.toBeVisible()
  })
})
