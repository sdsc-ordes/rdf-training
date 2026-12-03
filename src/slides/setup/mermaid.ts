import { defineMermaidSetup } from '@slidev/types'

// Mermaid can't read CSS variables; these mirror external/sdsc-slides/references/tokens.toml.
// Mermaid wraps a label line wider than flowchart.wrappingWidth with CSS that some browsers do not apply, and they
// cut the text off. 200 px (about 25 characters) fits one IRI such as rec:DairyProduct; break longer lines with <br/>.
// check-overflow.mjs flags a line that still wraps on its own.
export default defineMermaidSetup(() => ({
  flowchart: { wrappingWidth: 200 },
  theme: 'base',
  themeVariables: {
    fontFamily: 'Switzer, Calibri, sans-serif',
    primaryColor: '#DDDEEC',
    primaryTextColor: '#26235C',
    primaryBorderColor: '#5561A6',
    secondaryColor: '#F4F3F8',
    tertiaryColor: '#FFFFFF',
    lineColor: '#5561A6',
    edgeLabelBackground: '#FFFFFF',
  },
}))
