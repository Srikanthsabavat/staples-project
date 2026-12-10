import { createGlobalStyle } from 'styled-components'

export const CustomStyles = createGlobalStyle`
.sb-show-main.sb-main-padded {
  margin: 0;
  padding: 1rem 24px;
}
.sbdocs-content {
  max-width: 1464px;
  padding-left: 24px;
  padding-right: 24px;
}

.sbdocs-content ul,
.sbdocs-content ol {
  list-style-position: outside;
  padding-left: 1.5rem;
}

.sbdocs-content ul {
  list-style-type: disc;
}

.sbdocs-content ol {
  list-style-type: decimal;
}

.sbdocs-content ul ul {
  list-style-type: circle;
}

.sbdocs-content li {
  padding-left: 0;
}

.sbdocs-content li::before {
  content: none;
  display: none;
}

.docs-story {
  max-height: none !important;
  overflow: visible !important;
}

.sbdocs-preview pre.prismjs,
.sbdocs-preview pre.prismjs code {
  color: #f8f8f2;
}

.docs-story > div:first-child,
.docs-story > div:first-child > div,
.docs-story [id^='story--'] {
  height: auto !important;
  min-height: max-content;
}`
