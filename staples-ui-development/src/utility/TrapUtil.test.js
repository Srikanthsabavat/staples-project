import { render, screen, cleanup } from '@testing-library/react'
import React from 'react'
import { isElementFocusable, getTabIndex, getFocusableElements } from './TrapUtil'

const Input = props => <input {...props} />

describe('TrapUtil', () => {

    afterEach(() => {
        cleanup
    })

    it('isElementFocusable method with disabled Input return false', () => {
        render(<Input
          data-testid="disabledInput"
          disabled
        />)
        let ele = screen.getByTestId('disabledInput')
        expect(isElementFocusable(ele)).toBe(false)
    })

    it('isElementFocusable method with hiddent Input return false', () => {
        render(<Input
          data-testid="hiddentInput"
          disabled
        />)
        let ele = screen.getByTestId('hiddentInput')
        expect(isElementFocusable(ele)).toBe(false)
    })

    it('isElementFocusable with any element return true', () => {
        render(<Input
          defaultValue="test"
          data-testid="isFocusable"
        />)
        let ele = screen.getByTestId('isFocusable')
        expect(isElementFocusable(ele)).toBe(true)
    })

    it('getTabIndex method with input element return 0', () => {
        render(<Input
          defaultValue="test"
          data-testid="tabIndex0"
        />)
        let ele = screen.getByTestId('tabIndex0')
        expect(getTabIndex(ele)).toBe(0)
    })

    it('getTabIndex method without tabIndex return -1', () => {
        render(<div data-testid="tabIndextNegative">Test </div>)
        let ele = screen.getByTestId('tabIndextNegative')
        expect(getTabIndex(ele)).toBe(-1)
    })

    it('getTabIndex method with tabIndex not a number return -1', () => {
        render(<div
          data-testid="tabIndexNAN"
          tabIndex='test'
        >Test </div>)
        let ele = screen.getByTestId('tabIndexNAN')
        expect(getTabIndex(ele)).toBe(0)
    })

    it('getFocusableElements method with disabled Input return empty array', () => {
        render(
            <div>
                <Input
                  data-testid="disabledInput"
                  disabled
                />
            </div>
        )
        let ele = screen.getByTestId('disabledInput')
        expect(getFocusableElements(ele).length).toBe(0)
    })

    it('getFocusableElements method without root return empty array', () => {
        expect(getFocusableElements(null).length).toBe(0)
    })

    it('getFocusableElements method with aria-hidden Input return empty array', () => {
        render(
            <div data-testid="root">
                <Input
                  data-testid="hiddenInput"
                  aria-hidden="true"
                />
            </div>
        )
        let ele = screen.getByTestId('root')
        expect(getFocusableElements(ele).length).toBe(0)
    })


    it('getFocusableElements method with Input return array lenght 1', () => {
        render(
            <div data-testid="root">
                <Input data-testid="validInput" />
            </div>
        )
        let ele = screen.getByTestId('root')
        expect(getFocusableElements(ele).length).toBe(1)
    })
})
