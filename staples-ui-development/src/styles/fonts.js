const type = {
  motiva: '"Motiva", Helvetica, Arial, sans-serif',
  motiva_italic: '"Motiva-Italic", "Motiva", Helvetica, Arial, sans-serif',
  motiva_bold: '"Motiva-Bold", "Motiva", Helvetica, Arial, sans-serif',
  motiva_bold_italic: '"Motiva-Bold-Italic", "Motiva", Helvetica, Arial, sans-serif',
  motiva_medium: '"Motiva-Medium", "Motiva", Helvetica, Arial, sans-serif',
  motiva_medium_italic: '"Motiva-Medium-Italic", "Motiva", Helvetica, Arial, sans-serif',
  motiva_extra_bold: '"Motiva-Extra-Bold", "Motiva", Helvetica, Arial, sans-serif',
  motiva_extra_bold_italic: '"Motiva-Extra-Bold-Italic", "Motiva", Helvetica, Arial, sans-serif',
  motiva_black: '"Motiva-Black", "Motiva", Helvetica, Arial, sans-serif',
  motiva_black_italic: '"Motiva-Black-Italic", "Motiva", Helvetica, Arial, sans-serif',
  motiva_light: '"Motiva-Light", "Motiva", Helvetica, Arial, sans-serif',
  motiva_light_italic: '"Motiva-Light-Italic", "Motiva", Helvetica, Arial, sans-serif',
  handwriting: '"Rocket-Clouds", serif',
  handwriting_italic: '"Rocket-Clouds-Italic", serif',
  code: '"SFMono-Regular", Consolas, "Liberation Mono", Menlo, Courier, monospace',
}

const size = {
  default: '14px',
  lg: '16px',
  md: '14px',
  sm: '12px',
}

const roles = {
  h1: {
    fontFamily: type.motiva_bold,
    fontSize: 32,
    lineHeight: 40,
    sm: { fontSize: 24, lineHeight: 30 },
  },
  h2: {
    fontFamily: type.motiva_bold,
    fontSize: 26,
    lineHeight: 32,
    sm: { fontSize: 20, lineHeight: 26 },
  },
  h3: {
    fontFamily: type.motiva_bold,
    fontSize: 20,
    lineHeight: 26,
    sm: { fontSize: 18, lineHeight: 24 },
  },
  h4: {
    fontFamily: type.motiva_bold,
    fontSize: 18,
    lineHeight: 24,
    sm: { fontSize: 16, lineHeight: 22 },
  },

  body: {
    fontFamily: type.motiva_light,
    fontSize: 16,
    lineHeight: 24,
    sm: {
      fontFamily: type.motiva,
      fontSize: 14,
      lineHeight: 18,
    },
  },

  body_emphasis: {
    fontFamily: type.motiva_medium,
    fontSize: 16,
    lineHeight: 24,
    sm: { fontSize: 14, lineHeight: 18 },
  },

  body_light: {
    fontFamily: type.motiva_light,
    fontSize: 16,
    lineHeight: 24,
    sm: {
      fontFamily: type.motiva_light,
      fontSize: 14,
      lineHeight: 18,
    },
  },

  body_2: {
    fontFamily: type.motiva,
    fontSize: 13,
    lineHeight: 18,
  },

  body_2_emphasis: {
    fontFamily: type.motiva_medium,
    fontSize: 13,
    lineHeight: 18,
  },

  body_2_light: {
    fontFamily: type.motiva,
    fontSize: 13,
    lineHeight: 18,
  },

  mini: {
    fontFamily: type.motiva_light,
    fontSize: 14,
    lineHeight: 20,
    sm: {
      fontFamily: type.motiva,
      fontSize: 12,
      lineHeight: 16,
    },
  },

  legal: {
    fontFamily: type.motiva_light,
    fontSize: 12,
    lineHeight: 16,
  },

  mkt_h1_lg: {
    fontFamily: type.motiva_bold,
    fontSize: 48,
    lineHeight: 56,
  },

  mkt_h1_xl: {
    fontFamily: type.motiva_bold,
    fontSize: 64,
    lineHeight: 72,
  },
}

export const typography = {
  type,
  size,
  roles,
}
