import {
  required,
  validateForRequired,
  getValidation,
  emailValidator,
  phoneValidator,
  passwordValidator,
  formatPhoneNumber,
  formatInput,
  hasInvalidCharacters,
  phoneNumber,
  minLength,
  maxLength,
  email,
  setValueToFormik,
  // limitNumber
} from './validation'

describe('Method validateForRequired', () => {
    it('Value "" should return "Required"', () => {
        expect(validateForRequired('')).toBe('Required')
    })

    it('Value "   " should return "Required"', () => {
        expect(validateForRequired('  ')).toBe('Required')
    })

    it('Value "test" should return "undefined"', () => {
        expect(validateForRequired('test')).toBe(undefined)
    })
})

describe('Method validateForRequired', () => {
    it('Without param retun "null"', () => {
        expect(getValidation()).toBeNull()
    })

    it('With param null, true  return "validateForRequired"', () => {
        expect(getValidation(null, true)).toBe(validateForRequired)
    })

    it('With param email, true  return "emailValidator"', () => {
        expect(getValidation('email', true)).toBe(emailValidator)
    })

    it('With param phone, true  return "phoneValidator"', () => {
        expect(getValidation('phone', true)).toBe(phoneValidator)
    })

    it('With param password, true  return "passwordValidator"', () => {
       expect(getValidation('password', true)).toBe(passwordValidator)
    })
})

describe('Method formatPhoneNumber', () => {
    it('Without param retun ""', () => {
        expect(formatPhoneNumber()).toBe('')
    })

    it('With param "123" retun "123"', () => {
        expect(formatPhoneNumber('123')).toBe('123')
    })

    it('With param "1234" retun "123-4"', () => {
        expect(formatPhoneNumber('1234')).toBe('123-4')
    })

    it('With param "12345678" retun "(123) 456-78"', () => {
        expect(formatPhoneNumber('12345678')).toBe('(123) 456-78')
    })

    it('With param "1234567890" retun "(123) 456-7890"', () => {
        expect(formatPhoneNumber('1234567890')).toBe('(123) 456-7890')
    })
})

describe('Method formatInput', () => {
    it('With params "", "phone" return ""', () => {
        expect(formatInput('', 'phone')).toBe('')
    })

    it('With params "123", "phone" return "123"', () => {
        expect(formatInput('123', 'phone')).toBe('123')
    })

    it('With params "1234", "phone" return "123-4"', () => {
        expect(formatInput('1234', 'phone')).toBe('123-4')
    })

    it('With params "12345678", "phone" return "(123) 456-78"', () => {
        expect(formatInput('12345678', 'phone')).toBe('(123) 456-78')
    })

    it('With params "1234567890", "phone" return "(123) 456-78"', () => {
        expect(formatInput('1234567890', 'phone')).toBe('(123) 456-7890')
    })

    it('With params "", "email" return ""', () => {
        expect(formatInput('', 'email')).toBe('')
    })

    it('Without params return "undefined"', () => {
        expect(formatInput()).toBeUndefined()
    })

    it('With params "test"  return "test"', () => {
        expect(formatInput('test')).toBe('test')
    })
})

describe('Method hasInvalidCharacters', () => {
    it('With params "+=()"  return "true"', () => {
        expect(hasInvalidCharacters('+=()')).toBe(true)
    })

    it('With params "abd ABC 133 -\'."  return "false"', () => {
        expect(hasInvalidCharacters('abd ABC 133 ')).toBe(false)
    })

    it('With params "abd ABC 133 -\'. +=()"  return "true"', () => {
        expect(hasInvalidCharacters('abd ABC 133 -\'. +=()')).toBe(true)
    })
})

describe('Method phoneNumber', () => {
    it('Value "sddsfsd" should return Invalid phone number ', () => {
        expect(phoneNumber('sddsfsd')).toBe('Please enter a valid phone number.')
    })

    it('Value "sddsfs233d" should return Invalid phone number ', () => {
        expect(phoneNumber('sddsfsd')).toBe('Please enter a valid phone number.')
    })

    it('Value "abd ABC 133 -\'. +=()" should return Invalid phone number ', () => {
        expect(phoneNumber('sddsfsd')).toBe('Please enter a valid phone number.')
    })

    it('Value "1234567890" should return "Please enter a valid phone number" ', () => {
        expect(phoneNumber('1234567890')).toBe('Please enter a valid phone number.')
    })

    it('Value "2345678901" should return undefined ', () => {
        expect(phoneNumber('2345678901')).toBeUndefined()
    })

})
/*
describe('Method limitNumber', () => {
    it('Params "" should return "" ', () => {
        expect(limitNumber('')).toBe('')
    })

    it('Params "1234567" should return "1234567" ', () => {
        expect(limitNumber(1234567)).toBe(1234567)
    })

    it('Params "1234567, 3" should return "123" ', () => {
        expect(limitNumber(1234567, 3)).toBe(123)
    })
})
*/
describe('Method Required', () => {
    it('Should return Required if value is not valid ', () => {
        expect(required('')).toEqual('Required')
    })

    it('Should return undefined if value is valid ', () => {
        expect(required('Value')).toEqual(undefined)
    })
})

describe('Method maxLength', () => {
    it('Should return error message if value.length is not valid ', () => {
        expect(maxLength(5)('Value123')).toEqual('Must be 5 characters or less')
    })

    it('Should return undefined if value.length is valid ', () => {
        expect(maxLength(5)('Value')).toEqual(undefined)
    })
})

describe('Method minLength', () => {
    it('Should return error message if value.length is not valid ', () => {
        expect(minLength(5)('a')).toEqual('Must be 5 characters or more')
    })

    it('Should return undefined if value.length is valid ', () => {
        expect(minLength(5)('Value')).toEqual(undefined)
    })
})

describe('Method email', () => {
    it('Should return Invalid email address if value is not valid ', () => {
        expect(email('abc')).toEqual('Invalid email address')
    })

    it('Should return undefined if value is valid ', () => {
        expect(email('abc@example.com')).toEqual(undefined)
    })
})

describe('Method passwordValidator', () => {
    it('With params undefined, true, 8, 15, return "Required" ', () => {
        expect(passwordValidator(undefined, true, 8, 15)).toEqual('Required')
    })

    it('With params test, true, 8, 15, return "Must be 8 characters or more" ', () => {
        expect(passwordValidator('test', true, 8, 15)).toEqual('Must be 8 characters or more')
    })

    it('With params password, true, 8, 15, return "Must be 8 characters or more" ', () => {
        expect(passwordValidator('password', true, 8, 15)).toBeUndefined()
    })

    it('With params passwordtoooolong, true, 8, 15, return "Must be 8 characters or more" ', () => {
        expect(passwordValidator('passwordtoooolong', true, 8, 15)).toEqual('Must be 15 characters or less')
    })

    it('With params passwordtoolong, true, 8, 15, return "Must be 8 characters or more" ', () => {
        expect(passwordValidator('passwordtoolong', true, 8, 15)).toBeUndefined()
    })
})

describe('Method emailValidator', () => {
    it('With params undefined, true return "Required" ', () => {
        expect(emailValidator(undefined, true)).toEqual('Required')
    })

    it('With params test, true return "Invalid email address" ', () => {
        expect(emailValidator('test', true)).toEqual('Invalid email address')
    })

    it('With params test, false return "Invalid email address" ', () => {
        expect(emailValidator('test', false)).toEqual('Invalid email address')
    })

    it('With params email@staples.com, true return "Invalid email address" ', () => {
        expect(emailValidator('email@staples.com', true)).toBeUndefined()
    })

    it('With params email@staples.com, false return "Invalid email address" ', () => {
        expect(emailValidator('email@staples.com', false)).toBeUndefined()
    })
})

describe('Method phoneValidator', () => {
    it('With params undefined, true return "Required" ', () => {
        expect(phoneValidator(undefined, true)).toEqual('Required')
    })

    it('With params 1234, true return "Please enter a valid phone number." ', () => {
        expect(phoneValidator('1234', true)).toEqual('Please enter a valid phone number.')
    })

    it('With params 2345678901, true return "Please enter a valid phone number." ', () => {
        expect(phoneValidator('2345678901', true)).toBeUndefined()
    })

    it('With params 2345678901, false return "Please enter a valid phone number." ', () => {
        expect(phoneValidator('2345678901', false)).toBeUndefined()
    })
})

describe('Method setValueToFormik', () => {
    it('With params { setFieldTouched: () => { }, setFieldValue: () => {} }, \'test\', { name: \'firstName\' }, true return "undefined" ', () => {
        expect(setValueToFormik({ setFieldTouched: () => { }, setFieldValue: () => { } }, 'test', { name: 'firstName' }, true)).toBeUndefined()
    })

    it('With params { setFieldTouched: () => { } }, \'test\', { name: \'firstName\' }, false return "undefined" ', () => {
        expect(setValueToFormik({ setFieldTouched: () => { }, setFieldValue: () => { } }, 'test', { name: 'firstName' }, false)).toBeUndefined()
    })
})