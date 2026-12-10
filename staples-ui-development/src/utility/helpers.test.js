import { getInitialBreakpoint, sanitizeHTML } from './helpers'

describe('helpers', () => {

    it('uses the configured initial breakpoint when available', () => {
        const previousInitialBreakpoint = window.staplesInitialBreakpoint

        try {
            window.staplesInitialBreakpoint = 'sm'
            expect(getInitialBreakpoint()).toBe('sm')
        } finally {
            if (previousInitialBreakpoint === undefined) {
                delete window.staplesInitialBreakpoint
            } else {
                window.staplesInitialBreakpoint = previousInitialBreakpoint
            }
        }
    })

    it('sanitizeHTML method with different input string', () => {
        expect(sanitizeHTML('<img src=x onerror=alert(1)//>')).toBe('<img src="x">')
        expect(sanitizeHTML('<p>abc<iframe//src=jAva&Tab;script:alert(3)>def</p>')).toBe('<p>abc</p>')
        expect(sanitizeHTML('<script>alert(4)</script>')).toBe('')
    })
})