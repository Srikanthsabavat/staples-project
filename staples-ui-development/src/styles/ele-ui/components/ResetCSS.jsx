/* eslint-disable no-unused-vars */
import React from 'react'
import { installBrowserRollouts } from '../../../utility/browserRollouts'
import '../styles/base/all.scss'

installBrowserRollouts()

// load this early in nextjs to set foundation css and fonts.
const ResetCSS = () => null

export default ResetCSS
