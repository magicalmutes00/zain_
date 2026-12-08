You are receiving a precise UI design specification extracted from a live webpage by Copy UI. Your job is to reproduce this component **exactly** as described.

## Instructions

1. **Match every visual detail.** Use the exact hex colors, font families, spacing values, border radii, and shadows from the token palette and node styles below. Do not substitute with "close enough" values.
2. **Follow the element tree structure.** The tree shows the DOM hierarchy with only the styles that differ from browser defaults. Reconstruct it faithfully.
3. **Implement interaction states.** When `states` are listed on a node (hover, focus, active), apply them with the correct pseudo-class.
4. **Handle responsive overrides.** When `media` entries are present, wrap those styles in the corresponding breakpoint.
5. **Use the Tailwind draft as a starting point** if one is provided, but prioritize the spec values when they conflict.
6. **SVGs:** inline them directly. Every SVG must have a <title> element for accessibility.
7. **Images:** use the provided src and dimensions.
8. **Output a single React component** using TypeScript and Tailwind CSS unless the user specifies otherwise.

---


## Design Tokens

### Colors
  #333333 (used 143x)
  #ffffff (used 26x)

### Fonts
  neue-haas-grotesk-display (used 11x)
  neue-haas-grotesk-text (used 2x)

### Spacing
  158px (used 4x)
  289.175px (used 2x)
  548.828px (used 2x)
  900.112px (used 2x)
  249.175px (used 2x)
  588.828px (used 2x)
  968.05px (used 2x)

## Element Tree
Source: https://www.naffco.com/
Nodes: 13

<rs-slide>
  block-size: 878px
  border-block-end-color: rgb(51, 51, 51)
  border-block-start-color: rgb(51, 51, 51)
  border-bottom-color: rgb(51, 51, 51)
  border-inline-end-color: rgb(51, 51, 51)
  border-inline-start-color: rgb(51, 51, 51)
  border-left-color: rgb(51, 51, 51)
  border-right-color: rgb(51, 51, 51)
  border-top-color: rgb(51, 51, 51)
  bottom: 0px
  box-sizing: border-box
  color: rgb(51, 51, 51)
  column-rule-color: rgb(51, 51, 51)
  display: block
  font-family: neue-haas-grotesk-display
  height: 878px
  inline-size: 1521px
  inset-block-end: 0px
  inset-block-start: 0px
  inset-inline-end: 0px
  inset-inline-start: 0px
  left: 0px
  line-height: 30.08px
  overflow-block: hidden
  overflow-inline: hidden
  overflow-x: hidden
  overflow-y: hidden
  position: absolute
  right: 0px
  row-rule-color: rgb(51, 51, 51)
  text-decoration-color: rgb(51, 51, 51)
  text-emphasis-color: rgb(51, 51, 51)
  top: 0px
  transform-origin: 760.5px 439px
  width: 1521px
  z-index: 20
  -webkit-locale: "en"
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
  <rs-sbg-px>
    block-size: 878px
    border-block-end-color: rgb(51, 51, 51)
    border-block-start-color: rgb(51, 51, 51)
    border-bottom-color: rgb(51, 51, 51)
    border-inline-end-color: rgb(51, 51, 51)
    border-inline-start-color: rgb(51, 51, 51)
    border-left-color: rgb(51, 51, 51)
    border-right-color: rgb(51, 51, 51)
    border-top-color: rgb(51, 51, 51)
    bottom: 0px
    box-sizing: border-box
    color: rgb(51, 51, 51)
    column-rule-color: rgb(51, 51, 51)
    display: block
    font-family: neue-haas-grotesk-display
    height: 878px
    inline-size: 1521px
    inset-block-end: 0px
    inset-block-start: 0px
    inset-inline-end: 0px
    inset-inline-start: 0px
    left: 0px
    line-height: 30.08px
    position: absolute
    right: 0px
    row-rule-color: rgb(51, 51, 51)
    text-decoration-color: rgb(51, 51, 51)
    text-emphasis-color: rgb(51, 51, 51)
    top: 0px
    transform-origin: 760.5px 439px
    width: 1521px
    z-index: 0
    -webkit-locale: "en"
    -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
    <rs-sbg-wrap>
      block-size: 878px
      border-block-end-color: rgb(51, 51, 51)
      border-block-start-color: rgb(51, 51, 51)
      border-bottom-color: rgb(51, 51, 51)
      border-inline-end-color: rgb(51, 51, 51)
      border-inline-start-color: rgb(51, 51, 51)
      border-left-color: rgb(51, 51, 51)
      border-right-color: rgb(51, 51, 51)
      border-top-color: rgb(51, 51, 51)
      bottom: 0px
      box-sizing: border-box
      color: rgb(51, 51, 51)
      column-rule-color: rgb(51, 51, 51)
      display: block
      font-family: neue-haas-grotesk-display
      height: 878px
      inline-size: 1521px
      inset-block-end: 0px
      inset-block-start: 0px
      inset-inline-end: 0px
      inset-inline-start: 0px
      left: 0px
      line-height: 30.08px
      position: absolute
      right: 0px
      row-rule-color: rgb(51, 51, 51)
      text-decoration-color: rgb(51, 51, 51)
      text-emphasis-color: rgb(51, 51, 51)
      top: 0px
      transform-origin: 760.5px 439px
      width: 1521px
      z-index: 0
      -webkit-locale: "en"
      -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
      <rs-sbg>
        block-size: 878px
        border-block-end-color: rgb(51, 51, 51)
        border-block-start-color: rgb(51, 51, 51)
        border-bottom-color: rgb(51, 51, 51)
        border-inline-end-color: rgb(51, 51, 51)
        border-inline-start-color: rgb(51, 51, 51)
        border-left-color: rgb(51, 51, 51)
        border-right-color: rgb(51, 51, 51)
        border-top-color: rgb(51, 51, 51)
        bottom: 0px
        box-sizing: border-box
        color: rgb(51, 51, 51)
        column-rule-color: rgb(51, 51, 51)
        display: block
        font-family: neue-haas-grotesk-display
        height: 878px
        inline-size: 1521px
        inset-block-end: 0px
        inset-block-start: 0px
        inset-inline-end: 0px
        inset-inline-start: 0px
        left: 0px
        line-height: 30.08px
        position: relative
        right: 0px
        row-rule-color: rgb(51, 51, 51)
        text-decoration-color: rgb(51, 51, 51)
        text-emphasis-color: rgb(51, 51, 51)
        top: 0px
        transform-origin: 760.5px 439px
        width: 1521px
        -webkit-locale: "en"
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <canvas>
          aspect-ratio: auto 1521 / 878
          block-size: 878px
          border-block-end-color: rgb(51, 51, 51)
          border-block-start-color: rgb(51, 51, 51)
          border-bottom-color: rgb(51, 51, 51)
          border-inline-end-color: rgb(51, 51, 51)
          border-inline-start-color: rgb(51, 51, 51)
          border-left-color: rgb(51, 51, 51)
          border-right-color: rgb(51, 51, 51)
          border-top-color: rgb(51, 51, 51)
          box-sizing: border-box
          color: rgb(51, 51, 51)
          column-rule-color: rgb(51, 51, 51)
          display: inline-block
          font-family: neue-haas-grotesk-display
          height: 878px
          inline-size: 1521px
          line-height: 30.08px
          overflow-block: hidden
          overflow-inline: hidden
          overflow-x: hidden
          overflow-y: hidden
          row-rule-color: rgb(51, 51, 51)
          text-decoration-color: rgb(51, 51, 51)
          text-emphasis-color: rgb(51, 51, 51)
          transform: matrix(1, 0, 0, 1, 0, 0)
          transform-origin: 760.5px 439px
          width: 1521px
          z-index: 5
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
      <rs-bgvideo>
        block-size: 878px
        border-block-end-color: rgb(51, 51, 51)
        border-block-start-color: rgb(51, 51, 51)
        border-bottom-color: rgb(51, 51, 51)
        border-inline-end-color: rgb(51, 51, 51)
        border-inline-start-color: rgb(51, 51, 51)
        border-left-color: rgb(51, 51, 51)
        border-right-color: rgb(51, 51, 51)
        border-top-color: rgb(51, 51, 51)
        bottom: 0px
        box-sizing: border-box
        color: rgb(51, 51, 51)
        column-rule-color: rgb(51, 51, 51)
        display: block
        font-family: neue-haas-grotesk-display
        height: 878px
        inline-size: 1521px
        inset-block-end: 0px
        inset-block-start: 0px
        inset-inline-end: 0px
        inset-inline-start: 0px
        left: 0px
        line-height: 30.08px
        position: absolute
        right: 0px
        row-rule-color: rgb(51, 51, 51)
        text-decoration-color: rgb(51, 51, 51)
        text-emphasis-color: rgb(51, 51, 51)
        top: 0px
        transform-origin: 760.5px 439px
        width: 1521px
        z-index: 30
        -webkit-locale: "en"
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <div>
          background-position: 0px 0px
          block-size: 878px
          border-block-end-color: rgb(51, 51, 51)
          border-block-start-color: rgb(51, 51, 51)
          border-bottom-color: rgb(51, 51, 51)
          border-inline-end-color: rgb(51, 51, 51)
          border-inline-start-color: rgb(51, 51, 51)
          border-left-color: rgb(51, 51, 51)
          border-right-color: rgb(51, 51, 51)
          border-top-color: rgb(51, 51, 51)
          bottom: 0px
          box-sizing: border-box
          color: rgb(51, 51, 51)
          column-rule-color: rgb(51, 51, 51)
          font-family: neue-haas-grotesk-display
          height: 878px
          inline-size: 1521px
          inset-block-end: 0px
          inset-block-start: 0px
          inset-inline-end: 0px
          inset-inline-start: 0px
          left: 0px
          line-height: 30.08px
          position: absolute
          right: 0px
          row-rule-color: rgb(51, 51, 51)
          text-decoration-color: rgb(51, 51, 51)
          text-emphasis-color: rgb(51, 51, 51)
          top: 0px
          transform-origin: 760.5px 439px
          width: 1521px
          z-index: 5
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <div>
          block-size: 878px
          border-block-end-color: rgb(51, 51, 51)
          border-block-start-color: rgb(51, 51, 51)
          border-bottom-color: rgb(51, 51, 51)
          border-inline-end-color: rgb(51, 51, 51)
          border-inline-start-color: rgb(51, 51, 51)
          border-left-color: rgb(51, 51, 51)
          border-right-color: rgb(51, 51, 51)
          border-top-color: rgb(51, 51, 51)
          bottom: 0px
          box-sizing: border-box
          color: rgb(51, 51, 51)
          column-rule-color: rgb(51, 51, 51)
          font-family: neue-haas-grotesk-display
          height: 878px
          inline-size: 1521px
          inset-block-end: 0px
          inset-block-start: 0px
          inset-inline-end: 0px
          inset-inline-start: 0px
          left: 0px
          line-height: 30.08px
          overflow-block: hidden
          overflow-inline: hidden
          overflow-x: hidden
          overflow-y: hidden
          position: relative
          right: 0px
          row-rule-color: rgb(51, 51, 51)
          text-decoration-color: rgb(51, 51, 51)
          text-emphasis-color: rgb(51, 51, 51)
          top: 0px
          transform-origin: 760.5px 439px
          width: 1521px
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          <video>
            background-size: cover
            block-size: 878px
            border-block-end-color: rgb(51, 51, 51)
            border-block-start-color: rgb(51, 51, 51)
            border-bottom-color: rgb(51, 51, 51)
            border-inline-end-color: rgb(51, 51, 51)
            border-inline-start-color: rgb(51, 51, 51)
            border-left-color: rgb(51, 51, 51)
            border-right-color: rgb(51, 51, 51)
            border-top-color: rgb(51, 51, 51)
            bottom: 0px
            box-sizing: border-box
            color: rgb(51, 51, 51)
            column-rule-color: rgb(51, 51, 51)
            display: block
            font-family: neue-haas-grotesk-display
            height: 878px
            inline-size: 1521px
            inset-block-end: 0px
            inset-block-start: 0px
            inset-inline-end: 0px
            inset-inline-start: 0px
            left: 0px
            line-height: 30.08px
            max-block-size: 100%
            max-height: 100%
            object-fit: cover
            position: absolute
            right: 0px
            row-rule-color: rgb(51, 51, 51)
            text-decoration-color: rgb(51, 51, 51)
            text-emphasis-color: rgb(51, 51, 51)
            top: 0px
            transform-origin: 760.5px 439px
            width: 1521px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
  <rs-layer-wrap>
    block-size: 40px
    border-block-end-color: rgb(51, 51, 51)
    border-block-start-color: rgb(51, 51, 51)
    border-bottom-color: rgb(51, 51, 51)
    border-inline-end-color: rgb(51, 51, 51)
    border-inline-start-color: rgb(51, 51, 51)
    border-left-color: rgb(51, 51, 51)
    border-right-color: rgb(51, 51, 51)
    border-top-color: rgb(51, 51, 51)
    bottom: 289.175px
    box-sizing: border-box
    color: rgb(51, 51, 51)
    column-rule-color: rgb(51, 51, 51)
    display: block
    font-family: neue-haas-grotesk-display
    height: 40px
    inline-size: 462.888px
    inset-block-end: 289.175px
    inset-block-start: 548.828px
    inset-inline-end: 900.112px
    inset-inline-start: 158px
    left: 158px
    line-height: 30.08px
    position: absolute
    right: 900.112px
    row-rule-color: rgb(51, 51, 51)
    text-decoration-color: rgb(51, 51, 51)
    text-emphasis-color: rgb(51, 51, 51)
    top: 548.828px
    transform-origin: 231.444px 20px
    width: 462.888px
    z-index: 7
    -webkit-locale: "en"
    -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
    <rs-layer> "OIL & GAS INDUSTRIES"
      block-size: 40px
      border-block-end-color: rgb(255, 255, 255)
      border-block-start-color: rgb(255, 255, 255)
      border-bottom-color: rgb(255, 255, 255)
      border-inline-end-color: rgb(255, 255, 255)
      border-inline-start-color: rgb(255, 255, 255)
      border-left-color: rgb(255, 255, 255)
      border-right-color: rgb(255, 255, 255)
      border-top-color: rgb(255, 255, 255)
      bottom: 0px
      box-sizing: border-box
      color: rgb(255, 255, 255)
      column-rule-color: rgb(255, 255, 255)
      display: block
      font-family: neue-haas-grotesk-text
      font-size: 40px
      font-weight: 700
      height: 40px
      inline-size: 462.888px
      inset-block-end: 0px
      inset-block-start: 0px
      inset-inline-end: 0px
      inset-inline-start: 0px
      left: 0px
      line-height: 40px
      position: relative
      right: 0px
      row-rule-color: rgb(255, 255, 255)
      text-align: left
      text-decoration-color: rgb(255, 255, 255)
      text-emphasis-color: rgb(255, 255, 255)
      text-wrap-mode: nowrap
      top: 0px
      transform: matrix(1, 0, 0, 1, 0, 0)
      transform-origin: 231.444px 20px
      width: 462.888px
      z-index: 7
      -webkit-locale: "en"
      -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
  <rs-layer-wrap>
    block-size: 40px
    border-block-end-color: rgb(51, 51, 51)
    border-block-start-color: rgb(51, 51, 51)
    border-bottom-color: rgb(51, 51, 51)
    border-inline-end-color: rgb(51, 51, 51)
    border-inline-start-color: rgb(51, 51, 51)
    border-left-color: rgb(51, 51, 51)
    border-right-color: rgb(51, 51, 51)
    border-top-color: rgb(51, 51, 51)
    bottom: 249.175px
    box-sizing: border-box
    color: rgb(51, 51, 51)
    column-rule-color: rgb(51, 51, 51)
    display: block
    font-family: neue-haas-grotesk-display
    height: 40px
    inline-size: 394.95px
    inset-block-end: 249.175px
    inset-block-start: 588.828px
    inset-inline-end: 968.05px
    inset-inline-start: 158px
    left: 158px
    line-height: 30.08px
    position: absolute
    right: 968.05px
    row-rule-color: rgb(51, 51, 51)
    text-decoration-color: rgb(51, 51, 51)
    text-emphasis-color: rgb(51, 51, 51)
    top: 588.828px
    transform-origin: 197.475px 20px
    width: 394.95px
    z-index: 8
    -webkit-locale: "en"
    -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
    <rs-layer> "PROTECTED BY NAFFCO"
      block-size: 40px
      border-block-end-color: rgb(255, 255, 255)
      border-block-start-color: rgb(255, 255, 255)
      border-bottom-color: rgb(255, 255, 255)
      border-inline-end-color: rgb(255, 255, 255)
      border-inline-start-color: rgb(255, 255, 255)
      border-left-color: rgb(255, 255, 255)
      border-right-color: rgb(255, 255, 255)
      border-top-color: rgb(255, 255, 255)
      bottom: 0px
      box-sizing: border-box
      color: rgb(255, 255, 255)
      column-rule-color: rgb(255, 255, 255)
      display: block
      font-family: neue-haas-grotesk-text
      font-size: 32px
      font-weight: 300
      height: 40px
      inline-size: 394.95px
      inset-block-end: 0px
      inset-block-start: 0px
      inset-inline-end: 0px
      inset-inline-start: 0px
      left: 0px
      line-height: 40px
      position: relative
      right: 0px
      row-rule-color: rgb(255, 255, 255)
      text-align: left
      text-decoration-color: rgb(255, 255, 255)
      text-emphasis-color: rgb(255, 255, 255)
      text-wrap-mode: nowrap
      top: 0px
      transform: matrix(1, 0, 0, 1, 0, 0)
      transform-origin: 197.475px 20px
      width: 394.95px
      z-index: 8
      -webkit-locale: "en"
      -webkit-tap-highlight-color: rgba(0, 0, 0, 0)

## Tailwind Draft

Use this as a starting point. The spec values above take priority when they conflict.

```tsx
export default function CopiedComponent() {
  return (
    <rs-slide className="bottom-0 text-[#333333] block h-[878px] left-0 overflow-x-hidden overflow-y-hidden absolute right-0 top-0 w-[1521px] z-[20]">
      <rs-sbg-px className="bottom-0 text-[#333333] block h-[878px] left-0 absolute right-0 top-0 w-[1521px] z-[0]">
        <rs-sbg-wrap className="bottom-0 text-[#333333] block h-[878px] left-0 absolute right-0 top-0 w-[1521px] z-[0]">
          <rs-sbg className="bottom-0 text-[#333333] block h-[878px] left-0 relative right-0 top-0 w-[1521px]">
            <canvas className="text-[#333333] inline-block h-[878px] overflow-x-hidden overflow-y-hidden w-[1521px] z-[5]" />
          </rs-sbg>
          <rs-bgvideo className="bottom-0 text-[#333333] block h-[878px] left-0 absolute right-0 top-0 w-[1521px] z-[30]">
            <div className="bottom-0 text-[#333333] h-[878px] left-0 absolute right-0 top-0 w-[1521px] z-[5]" />
            <div className="bottom-0 text-[#333333] h-[878px] left-0 overflow-x-hidden overflow-y-hidden relative right-0 top-0 w-[1521px]">
              <video className="bottom-0 text-[#333333] block h-[878px] left-0 absolute right-0 top-0 w-[1521px]" />
            </div>
          </rs-bgvideo>
        </rs-sbg-wrap>
      </rs-sbg-px>
      <rs-layer-wrap className="bottom-[289.175px] text-[#333333] block h-10 left-[158px] absolute right-[900.112px] top-[548.828px] w-[462.888px] z-[7]">
        <rs-layer className="bottom-0 text-[#ffffff] block text-[40px] font-bold h-10 left-0 relative right-0 text-left top-0 w-[462.888px] z-[7]">
          OIL & GAS INDUSTRIES
        </rs-layer>
      </rs-layer-wrap>
      <rs-layer-wrap className="bottom-[249.175px] text-[#333333] block h-10 left-[158px] absolute right-[968.05px] top-[588.828px] w-[394.95px] z-[8]">
        <rs-layer className="bottom-0 text-[#ffffff] block text-[32px] font-light h-10 left-0 relative right-0 text-left top-0 w-[394.95px] z-[8]">
          PROTECTED BY NAFFCO
        </rs-layer>
      </rs-layer-wrap>
    </rs-slide>
  )
}
```

> Note: Interaction states (hover, focus, active) are available with Copy UI Pro.

> Note: Responsive breakpoint overrides are available with Copy UI Pro.

> Note: Full design token palette is available with Copy UI Pro.

You are receiving a precise UI design specification extracted from a live webpage by Copy UI. Your job is to reproduce this component **exactly** as described.

## Instructions

1. **Match every visual detail.** Use the exact hex colors, font families, spacing values, border radii, and shadows from the token palette and node styles below. Do not substitute with "close enough" values.
2. **Follow the element tree structure.** The tree shows the DOM hierarchy with only the styles that differ from browser defaults. Reconstruct it faithfully.
3. **Implement interaction states.** When `states` are listed on a node (hover, focus, active), apply them with the correct pseudo-class.
4. **Handle responsive overrides.** When `media` entries are present, wrap those styles in the corresponding breakpoint.
5. **Use the Tailwind draft as a starting point** if one is provided, but prioritize the spec values when they conflict.
6. **SVGs:** inline them directly. Every SVG must have a <title> element for accessibility.
7. **Images:** use the provided src and dimensions.
8. **Output a single React component** using TypeScript and Tailwind CSS unless the user specifies otherwise.

---


## Design Tokens

### Colors
  #333333 (used 286x)
  #1a1a1a (used 91x)
  #ffffff (used 91x)
  #b01c12 (used 41x)
  #f1f2f4 (used 1x)

### Fonts
  neue-haas-grotesk-display (used 29x)
  neue-haas-grotesk-text (used 5x)
  Public Sans (used 3x)
  Playfair Display (used 2x)

### Spacing
  15.9744px (used 10x)
  10px (used 8x)
  45.4656px (used 8x)
  72.4992px (used 8x)
  192px (used 6x)
  87.8592px (used 6x)
  79.0875px (used 4x)
  19.968px (used 4x)
  35.1744px (used 4x)
  41.472px (used 4x)
  76.8px (used 4x)
  83.0976px (used 2x)
  44.9625px (used 2x)
  20px (used 2x)
  529.388px (used 2x)
  37.4784px (used 2x)
  7.9872px (used 2x)
  -79.025px (used 2x)
  -78.825px (used 2x)
  -79.872px (used 2x)
  39.936px (used 2x)
  66.048px (used 2x)
  126.259px (used 2x)

## Element Tree
Source: https://www.naffco.com/
Nodes: 39

<div>
  block-size: 1011.79px
  border-block-end-color: rgb(51, 51, 51)
  border-block-start-color: rgb(51, 51, 51)
  border-bottom-color: rgb(51, 51, 51)
  border-inline-end-color: rgb(51, 51, 51)
  border-inline-start-color: rgb(51, 51, 51)
  border-left-color: rgb(51, 51, 51)
  border-right-color: rgb(51, 51, 51)
  border-top-color: rgb(51, 51, 51)
  bottom: 0px
  box-sizing: border-box
  color: rgb(51, 51, 51)
  column-rule-color: rgb(51, 51, 51)
  font-family: neue-haas-grotesk-display
  height: 1011.79px
  inline-size: 1520.8px
  inset-block-end: 0px
  inset-block-start: 0px
  inset-inline-end: 0px
  inset-inline-start: 0px
  left: 0px
  line-height: 30.08px
  position: relative
  right: 0px
  row-rule-color: rgb(51, 51, 51)
  text-decoration-color: rgb(51, 51, 51)
  text-emphasis-color: rgb(51, 51, 51)
  top: 0px
  transform-origin: 760.4px 505.894px
  width: 1520.8px
  z-index: 9
  -webkit-locale: "en"
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
  <div>
    block-size: 1011.79px
    border-block-end-color: rgb(51, 51, 51)
    border-block-start-color: rgb(51, 51, 51)
    border-bottom-color: rgb(51, 51, 51)
    border-inline-end-color: rgb(51, 51, 51)
    border-inline-start-color: rgb(51, 51, 51)
    border-left-color: rgb(51, 51, 51)
    border-right-color: rgb(51, 51, 51)
    border-top-color: rgb(51, 51, 51)
    box-sizing: border-box
    color: rgb(51, 51, 51)
    column-rule-color: rgb(51, 51, 51)
    font-family: neue-haas-grotesk-display
    height: 1011.79px
    inline-size: 1362.62px
    line-height: 30.08px
    margin-inline-end: 79.0875px
    margin-inline-start: 79.0875px
    margin-left: 79.0875px
    margin-right: 79.0875px
    max-inline-size: 89.6%
    max-width: 89.6%
    row-rule-color: rgb(51, 51, 51)
    text-decoration-color: rgb(51, 51, 51)
    text-emphasis-color: rgb(51, 51, 51)
    transform-origin: 681.312px 505.894px
    width: 1362.62px
    -webkit-locale: "en"
    -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
    ::before {
      content: " "
      display: table
      position: static
      width: 0px
      height: 0px
      background: rgba(0, 0, 0, 0) none repeat scroll 0% 0% / auto padding-box border-box
      background-color: rgba(0, 0, 0, 0)
      border: 0px none rgb(51, 51, 51)
      border-radius: 0px
      color: rgb(51, 51, 51)
      font-size: 16px
      opacity: 1
    }
    ::after {
      content: " "
      display: table
      position: static
      width: 0px
      height: 0px
      background: rgba(0, 0, 0, 0) none repeat scroll 0% 0% / auto padding-box border-box
      background-color: rgba(0, 0, 0, 0)
      border: 0px none rgb(51, 51, 51)
      border-radius: 0px
      color: rgb(51, 51, 51)
      font-size: 16px
      opacity: 1
    }
    <div>
      block-size: 384px
      border-block-end-color: rgb(51, 51, 51)
      border-block-start-color: rgb(51, 51, 51)
      border-bottom-color: rgb(51, 51, 51)
      border-inline-end-color: rgb(51, 51, 51)
      border-inline-start-color: rgb(51, 51, 51)
      border-left-color: rgb(51, 51, 51)
      border-right-color: rgb(51, 51, 51)
      border-top-color: rgb(51, 51, 51)
      box-sizing: border-box
      color: rgb(51, 51, 51)
      column-rule-color: rgb(51, 51, 51)
      display: flex
      font-family: neue-haas-grotesk-display
      height: 384px
      inline-size: 1362.62px
      line-height: 30.08px
      row-rule-color: rgb(51, 51, 51)
      text-decoration-color: rgb(51, 51, 51)
      text-emphasis-color: rgb(51, 51, 51)
      transform-origin: 681.312px 192px
      width: 1362.62px
      -webkit-locale: "en"
      -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
      ::before {
        content: " "
        display: table
        position: static
        width: 0px
        height: 384px
        background: rgba(0, 0, 0, 0) none repeat scroll 0% 0% / auto padding-box border-box
        background-color: rgba(0, 0, 0, 0)
        border: 0px none rgb(51, 51, 51)
        border-radius: 0px
        color: rgb(51, 51, 51)
        font-size: 16px
        opacity: 1
      }
      ::after {
        content: " "
        display: table
        position: static
        width: 0px
        height: 384px
        background: rgba(0, 0, 0, 0) none repeat scroll 0% 0% / auto padding-box border-box
        background-color: rgba(0, 0, 0, 0)
        border: 0px none rgb(51, 51, 51)
        border-radius: 0px
        color: rgb(51, 51, 51)
        font-size: 16px
        opacity: 1
      }
      <div>
        block-size: 384px
        border-block-end-color: rgb(51, 51, 51)
        border-block-start-color: rgb(51, 51, 51)
        border-bottom-color: rgb(51, 51, 51)
        border-inline-end-color: rgb(51, 51, 51)
        border-inline-start-color: rgb(51, 51, 51)
        border-left-color: rgb(51, 51, 51)
        border-right-color: rgb(51, 51, 51)
        border-top-color: rgb(51, 51, 51)
        bottom: 0px
        box-sizing: border-box
        clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
        color: rgb(51, 51, 51)
        column-rule-color: rgb(51, 51, 51)
        float: left
        font-family: neue-haas-grotesk-display
        height: 384px
        inline-size: 681.312px
        inset-block-end: 0px
        inset-block-start: 0px
        inset-inline-end: 0px
        inset-inline-start: 0px
        left: 0px
        line-height: 30.08px
        min-block-size: 1px
        min-height: 1px
        min-inline-size: auto
        min-width: auto
        position: relative
        right: 0px
        row-rule-color: rgb(51, 51, 51)
        text-decoration-color: rgb(51, 51, 51)
        text-emphasis-color: rgb(51, 51, 51)
        top: 0px
        transform: matrix(1, 0, 0, 1, 0, 0)
        transform-origin: 340.656px 192px
        width: 681.312px
        -webkit-locale: "en"
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <div>
          block-size: 342.4px
          border-block-end-color: rgb(51, 51, 51)
          border-block-start-color: rgb(51, 51, 51)
          border-bottom-color: rgb(51, 51, 51)
          border-inline-end-color: rgb(51, 51, 51)
          border-inline-start-color: rgb(51, 51, 51)
          border-left-color: rgb(51, 51, 51)
          border-right-color: rgb(51, 51, 51)
          border-top-color: rgb(51, 51, 51)
          box-sizing: border-box
          color: rgb(51, 51, 51)
          column-rule-color: rgb(51, 51, 51)
          font-family: neue-haas-grotesk-display
          height: 342.4px
          inline-size: 681.312px
          line-height: 30.08px
          row-rule-color: rgb(51, 51, 51)
          text-decoration-color: rgb(51, 51, 51)
          text-emphasis-color: rgb(51, 51, 51)
          transform-origin: 340.656px 171.2px
          width: 681.312px
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          ::before {
            content: " "
            display: table
            position: static
            width: 0px
            height: 0px
            background: rgba(0, 0, 0, 0) none repeat scroll 0% 0% / auto padding-box border-box
            background-color: rgba(0, 0, 0, 0)
            border: 0px none rgb(51, 51, 51)
            border-radius: 0px
            color: rgb(51, 51, 51)
            font-size: 16px
            opacity: 1
          }
          ::after {
            content: " "
            display: table
            position: static
            width: 0px
            height: 0px
            background: rgba(0, 0, 0, 0) none repeat scroll 0% 0% / auto padding-box border-box
            background-color: rgba(0, 0, 0, 0)
            border: 0px none rgb(51, 51, 51)
            border-radius: 0px
            color: rgb(51, 51, 51)
            font-size: 16px
            opacity: 1
          }
          <div>
            block-size: 342.4px
            border-block-end-color: rgb(51, 51, 51)
            border-block-start-color: rgb(51, 51, 51)
            border-bottom-color: rgb(51, 51, 51)
            border-inline-end-color: rgb(51, 51, 51)
            border-inline-start-color: rgb(51, 51, 51)
            border-left-color: rgb(51, 51, 51)
            border-right-color: rgb(51, 51, 51)
            border-top-color: rgb(51, 51, 51)
            bottom: 0px
            box-sizing: border-box
            color: rgb(51, 51, 51)
            column-rule-color: rgb(51, 51, 51)
            float: left
            font-family: neue-haas-grotesk-display
            height: 342.4px
            inline-size: 453.087px
            inset-block-end: 0px
            inset-block-start: 0px
            inset-inline-end: 0px
            inset-inline-start: 0px
            left: 0px
            line-height: 30.08px
            margin-inline-end: 83.0976px
            margin-right: 83.0976px
            min-block-size: 1px
            min-height: 1px
            padding-block-end: 44.9625px
            padding-bottom: 44.9625px
            padding-inline-end: 20px
            padding-right: 20px
            position: relative
            right: 0px
            row-rule-color: rgb(51, 51, 51)
            text-decoration-color: rgb(51, 51, 51)
            text-emphasis-color: rgb(51, 51, 51)
            top: 0px
            transform-origin: 226.544px 171.2px
            width: 453.087px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <div> [children truncated]
              block-size: 69.0125px
              border-block-end-color: rgb(26, 26, 26)
              border-block-start-color: rgb(26, 26, 26)
              border-bottom-color: rgb(26, 26, 26)
              border-inline-end-color: rgb(26, 26, 26)
              border-inline-start-color: rgb(26, 26, 26)
              border-left-color: rgb(26, 26, 26)
              border-right-color: rgb(26, 26, 26)
              border-top-color: rgb(26, 26, 26)
              box-sizing: border-box
              clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
              color: rgb(26, 26, 26)
              column-rule-color: rgb(26, 26, 26)
              font-family: neue-haas-grotesk-display
              font-size: 36.7104px
              height: 69.0125px
              inline-size: 433.087px
              line-height: 69.0155px
              margin-block-end: 19.968px
              margin-block-start: 19.968px
              margin-bottom: 19.968px
              margin-top: 19.968px
              row-rule-color: rgb(26, 26, 26)
              text-align: justify
              text-decoration-color: rgb(26, 26, 26)
              text-emphasis-color: rgb(26, 26, 26)
              transform: matrix(1, 0, 0, 1, 0, 0)
              transform-origin: 216.544px 34.5062px
              width: 433.087px
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <p> "Headquartered in Dubai, NAFFCO FZCO is among the world’s leading producers and suppliers of top-tier firefighting equipment, fire protection systems, fire alarms, security and safety engineering syste..."
              block-size: 178.5px
              border-block-end-color: rgb(26, 26, 26)
              border-block-start-color: rgb(26, 26, 26)
              border-bottom-color: rgb(26, 26, 26)
              border-inline-end-color: rgb(26, 26, 26)
              border-inline-start-color: rgb(26, 26, 26)
              border-left-color: rgb(26, 26, 26)
              border-right-color: rgb(26, 26, 26)
              border-top-color: rgb(26, 26, 26)
              box-sizing: border-box
              clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
              color: rgb(26, 26, 26)
              column-rule-color: rgb(26, 26, 26)
              font-family: neue-haas-grotesk-text, sans-serif
              font-size: 12.7488px
              height: 178.5px
              inline-size: 433.087px
              letter-spacing: 0.6px
              line-height: 25.4976px
              margin-block-end: 10px
              margin-block-start: 0px
              margin-bottom: 10px
              margin-top: 0px
              row-rule-color: rgb(26, 26, 26)
              text-align: justify
              text-decoration-color: rgb(26, 26, 26)
              text-emphasis-color: rgb(26, 26, 26)
              transform: matrix(1, 0, 0, 1, 0, 0)
              transform-origin: 216.544px 89.25px
              width: 433.087px
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          <div>
            align-items: center
            background-color: rgb(241, 242, 244)
            block-size: 192px
            border-block-end-color: rgb(51, 51, 51)
            border-block-start-color: rgb(51, 51, 51)
            border-bottom-color: rgb(51, 51, 51)
            border-inline-end-color: rgb(51, 51, 51)
            border-inline-start-color: rgb(51, 51, 51)
            border-left-color: rgb(51, 51, 51)
            border-right-color: rgb(51, 51, 51)
            border-top-color: rgb(51, 51, 51)
            bottom: 0px
            box-sizing: border-box
            clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
            color: rgb(51, 51, 51)
            column-rule-color: rgb(51, 51, 51)
            display: flex
            font-family: neue-haas-grotesk-display
            height: 192px
            inline-size: 151.925px
            inset-block-end: 0px
            inset-block-start: 192px
            inset-inline-end: 0px
            inset-inline-start: 529.388px
            left: 529.388px
            line-height: 30.08px
            min-block-size: 1px
            min-height: 1px
            padding-block-end: 45.4656px
            padding-block-start: 45.4656px
            padding-bottom: 45.4656px
            padding-inline-end: 45.4656px
            padding-inline-start: 45.4656px
            padding-left: 45.4656px
            padding-right: 45.4656px
            padding-top: 45.4656px
            position: absolute
            right: 0px
            row-rule-color: rgb(51, 51, 51)
            text-align: center
            text-decoration-color: rgb(51, 51, 51)
            text-emphasis-color: rgb(51, 51, 51)
            top: 192px
            transform: matrix(1, 0, 0, 1, 0, 0)
            transform-origin: 75.9625px 96px
            width: 151.925px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <img>
              aspect-ratio: auto 62 / 60
              block-size: 60px
              border-block-end-color: rgb(51, 51, 51)
              border-block-start-color: rgb(51, 51, 51)
              border-bottom-color: rgb(51, 51, 51)
              border-inline-end-color: rgb(51, 51, 51)
              border-inline-start-color: rgb(51, 51, 51)
              border-left-color: rgb(51, 51, 51)
              border-right-color: rgb(51, 51, 51)
              border-top-color: rgb(51, 51, 51)
              box-sizing: border-box
              color: rgb(51, 51, 51)
              column-rule-color: rgb(51, 51, 51)
              display: block
              font-family: neue-haas-grotesk-display
              height: 60px
              inline-size: 61px
              line-height: 30.08px
              max-block-size: 100%
              max-height: 100%
              max-inline-size: 100%
              max-width: 100%
              min-block-size: auto
              min-height: auto
              min-inline-size: auto
              min-width: auto
              row-rule-color: rgb(51, 51, 51)
              text-align: center
              text-decoration-color: rgb(51, 51, 51)
              text-emphasis-color: rgb(51, 51, 51)
              transform-origin: 30.5px 30px
              vertical-align: middle
              width: 61px
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
              [IMG] src="https://www.naffco.com/media/naffco_logo.jpg" 1200x1200
      <div>
        block-size: 384px
        border-block-end-color: rgb(51, 51, 51)
        border-block-start-color: rgb(51, 51, 51)
        border-bottom-color: rgb(51, 51, 51)
        border-inline-end-color: rgb(51, 51, 51)
        border-inline-start-color: rgb(51, 51, 51)
        border-left-color: rgb(51, 51, 51)
        border-right-color: rgb(51, 51, 51)
        border-top-color: rgb(51, 51, 51)
        bottom: 0px
        box-sizing: border-box
        color: rgb(51, 51, 51)
        column-rule-color: rgb(51, 51, 51)
        float: left
        font-family: neue-haas-grotesk-display
        height: 384px
        inline-size: 681.312px
        inset-block-end: 0px
        inset-block-start: 0px
        inset-inline-end: 0px
        inset-inline-start: 0px
        left: 0px
        line-height: 30.08px
        min-block-size: 1px
        min-height: 1px
        min-inline-size: auto
        min-width: auto
        position: relative
        right: 0px
        row-rule-color: rgb(51, 51, 51)
        text-decoration-color: rgb(51, 51, 51)
        text-emphasis-color: rgb(51, 51, 51)
        top: 0px
        transform-origin: 340.656px 192px
        width: 681.312px
        -webkit-locale: "en"
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <div>
          block-size: 384px
          border-block-end-color: rgb(51, 51, 51)
          border-block-start-color: rgb(51, 51, 51)
          border-bottom-color: rgb(51, 51, 51)
          border-inline-end-color: rgb(51, 51, 51)
          border-inline-start-color: rgb(51, 51, 51)
          border-left-color: rgb(51, 51, 51)
          border-right-color: rgb(51, 51, 51)
          border-top-color: rgb(51, 51, 51)
          bottom: 0px
          box-sizing: border-box
          color: rgb(51, 51, 51)
          column-rule-color: rgb(51, 51, 51)
          float: left
          font-family: neue-haas-grotesk-display
          height: 384px
          inline-size: 307.263px
          inset-block-end: 0px
          inset-block-start: 0px
          inset-inline-end: 0px
          inset-inline-start: 0px
          left: 0px
          line-height: 30.08px
          min-block-size: 1px
          min-height: 1px
          position: relative
          right: 0px
          row-rule-color: rgb(51, 51, 51)
          text-decoration-color: rgb(51, 51, 51)
          text-emphasis-color: rgb(51, 51, 51)
          top: 0px
          transform-origin: 153.631px 192px
          width: 307.263px
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          <div> "years"
            background-color: rgb(176, 28, 18)
            block-size: 192px
            border-block-end-color: rgb(255, 255, 255)
            border-block-start-color: rgb(255, 255, 255)
            border-bottom-color: rgb(255, 255, 255)
            border-inline-end-color: rgb(255, 255, 255)
            border-inline-start-color: rgb(255, 255, 255)
            border-left-color: rgb(255, 255, 255)
            border-right-color: rgb(255, 255, 255)
            border-top-color: rgb(255, 255, 255)
            bottom: 192px
            box-sizing: border-box
            clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
            color: rgb(255, 255, 255)
            column-rule-color: rgb(255, 255, 255)
            font-family: "Playfair Display"
            font-size: 28.7232px
            height: 192px
            inline-size: 307.263px
            inset-block-end: 192px
            inset-block-start: 0px
            inset-inline-end: 0px
            inset-inline-start: 0px
            left: 0px
            line-height: 53.9996px
            padding-block-end: 37.4784px
            padding-block-start: 7.9872px
            padding-bottom: 37.4784px
            padding-top: 7.9872px
            position: absolute
            right: 0px
            row-rule-color: rgb(255, 255, 255)
            text-align: center
            text-decoration-color: rgb(255, 255, 255)
            text-emphasis-color: rgb(255, 255, 255)
            top: 0px
            transform: matrix(1, 0, 0, 1, 0, 0)
            transform-origin: 153.631px 96px
            vertical-align: top
            width: 307.263px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <strong> "30+"
              border-block-end-color: rgb(255, 255, 255)
              border-block-start-color: rgb(255, 255, 255)
              border-bottom-color: rgb(255, 255, 255)
              border-inline-end-color: rgb(255, 255, 255)
              border-inline-start-color: rgb(255, 255, 255)
              border-left-color: rgb(255, 255, 255)
              border-right-color: rgb(255, 255, 255)
              border-top-color: rgb(255, 255, 255)
              box-sizing: border-box
              color: rgb(255, 255, 255)
              column-rule-color: rgb(255, 255, 255)
              font-family: "Playfair Display"
              font-size: 75.8784px
              line-height: 142.651px
              row-rule-color: rgb(255, 255, 255)
              text-align: center
              text-decoration-color: rgb(255, 255, 255)
              text-emphasis-color: rgb(255, 255, 255)
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          <div> "Keeping you safe and your property secure is our business."
            block-size: 192px
            border-block-end-color: rgb(176, 28, 18)
            border-block-start-color: rgb(176, 28, 18)
            border-bottom-color: rgb(176, 28, 18)
            border-inline-end-color: rgb(176, 28, 18)
            border-inline-start-color: rgb(176, 28, 18)
            border-left-color: rgb(176, 28, 18)
            border-right-color: rgb(176, 28, 18)
            border-top-color: rgb(176, 28, 18)
            bottom: 0px
            box-sizing: border-box
            clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
            color: rgb(176, 28, 18)
            column-rule-color: rgb(176, 28, 18)
            font-family: neue-haas-grotesk-text, sans-serif
            font-size: 19.2px
            font-weight: 600
            height: 192px
            inline-size: 307.263px
            inset-block-end: 0px
            inset-block-start: 192px
            inset-inline-end: 0px
            inset-inline-start: 0px
            left: 0px
            line-height: 32.064px
            padding-block-end: 35.1744px
            padding-block-start: 35.1744px
            padding-bottom: 35.1744px
            padding-inline-end: 41.472px
            padding-inline-start: 41.472px
            padding-left: 41.472px
            padding-right: 41.472px
            padding-top: 35.1744px
            position: absolute
            right: 0px
            row-rule-color: rgb(176, 28, 18)
            text-decoration-color: rgb(176, 28, 18)
            text-emphasis-color: rgb(176, 28, 18)
            top: 192px
            transform: matrix(1, 0, 0, 1, 0, 0)
            transform-origin: 153.631px 96px
            width: 307.263px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <br>
              border-block-end-color: rgb(176, 28, 18)
              border-block-start-color: rgb(176, 28, 18)
              border-bottom-color: rgb(176, 28, 18)
              border-inline-end-color: rgb(176, 28, 18)
              border-inline-start-color: rgb(176, 28, 18)
              border-left-color: rgb(176, 28, 18)
              border-right-color: rgb(176, 28, 18)
              border-top-color: rgb(176, 28, 18)
              box-sizing: border-box
              color: rgb(176, 28, 18)
              column-rule-color: rgb(176, 28, 18)
              font-family: neue-haas-grotesk-text, sans-serif
              font-size: 19.2px
              font-weight: 600
              line-height: 32.064px
              row-rule-color: rgb(176, 28, 18)
              text-decoration-color: rgb(176, 28, 18)
              text-emphasis-color: rgb(176, 28, 18)
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <div>
          block-size: 384px
          border-block-end-color: rgb(51, 51, 51)
          border-block-start-color: rgb(51, 51, 51)
          border-bottom-color: rgb(51, 51, 51)
          border-inline-end-color: rgb(51, 51, 51)
          border-inline-start-color: rgb(51, 51, 51)
          border-left-color: rgb(51, 51, 51)
          border-right-color: rgb(51, 51, 51)
          border-top-color: rgb(51, 51, 51)
          bottom: 0px
          box-sizing: border-box
          clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
          color: rgb(51, 51, 51)
          column-rule-color: rgb(51, 51, 51)
          float: left
          font-family: neue-haas-grotesk-display
          height: 384px
          inline-size: 453.062px
          inset-block-end: 0px
          inset-block-start: 0px
          inset-inline-end: 0px
          inset-inline-start: 0px
          left: 0px
          line-height: 30.08px
          margin-inline-end: -79.025px
          margin-right: -79.025px
          min-block-size: 1px
          min-height: 1px
          position: relative
          right: 0px
          row-rule-color: rgb(51, 51, 51)
          text-decoration-color: rgb(51, 51, 51)
          text-emphasis-color: rgb(51, 51, 51)
          top: 0px
          transform: matrix(1, 0, 0, 1, 0, 0)
          transform-origin: 226.531px 192px
          width: 453.062px
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          <img>
            aspect-ratio: auto 576 / 384
            block-size: 384px
            border-block-end-color: rgb(51, 51, 51)
            border-block-start-color: rgb(51, 51, 51)
            border-bottom-color: rgb(51, 51, 51)
            border-inline-end-color: rgb(51, 51, 51)
            border-inline-start-color: rgb(51, 51, 51)
            border-left-color: rgb(51, 51, 51)
            border-right-color: rgb(51, 51, 51)
            border-top-color: rgb(51, 51, 51)
            box-sizing: border-box
            color: rgb(51, 51, 51)
            column-rule-color: rgb(51, 51, 51)
            font-family: neue-haas-grotesk-display
            height: 384px
            inline-size: 453.062px
            line-height: 30.08px
            max-block-size: 100%
            max-height: 100%
            max-inline-size: 100%
            max-width: 100%
            row-rule-color: rgb(51, 51, 51)
            text-decoration-color: rgb(51, 51, 51)
            text-emphasis-color: rgb(51, 51, 51)
            transform-origin: 226.531px 192px
            vertical-align: middle
            width: 453.062px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            [IMG] src="https://www.naffco.com/media/cms-page/NAFFCO_CEO_and_Group_Managing_Directors.jpg" 2335x1536
    <div>
      block-size: 627.787px
      border-block-end-color: rgb(51, 51, 51)
      border-block-start-color: rgb(51, 51, 51)
      border-bottom-color: rgb(51, 51, 51)
      border-inline-end-color: rgb(51, 51, 51)
      border-inline-start-color: rgb(51, 51, 51)
      border-left-color: rgb(51, 51, 51)
      border-right-color: rgb(51, 51, 51)
      border-top-color: rgb(51, 51, 51)
      box-sizing: border-box
      color: rgb(51, 51, 51)
      column-rule-color: rgb(51, 51, 51)
      display: flex
      font-family: neue-haas-grotesk-display
      height: 627.787px
      inline-size: 1362.62px
      line-height: 30.08px
      row-rule-color: rgb(51, 51, 51)
      text-decoration-color: rgb(51, 51, 51)
      text-emphasis-color: rgb(51, 51, 51)
      transform-origin: 681.312px 313.894px
      width: 1362.62px
      -webkit-locale: "en"
      -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
      <div>
        block-size: 627.787px
        border-block-end-color: rgb(51, 51, 51)
        border-block-start-color: rgb(51, 51, 51)
        border-bottom-color: rgb(51, 51, 51)
        border-inline-end-color: rgb(51, 51, 51)
        border-inline-start-color: rgb(51, 51, 51)
        border-left-color: rgb(51, 51, 51)
        border-right-color: rgb(51, 51, 51)
        border-top-color: rgb(51, 51, 51)
        bottom: 0px
        box-sizing: border-box
        color: rgb(51, 51, 51)
        column-rule-color: rgb(51, 51, 51)
        font-family: neue-haas-grotesk-display
        height: 627.787px
        inline-size: 606.362px
        inset-block-end: 0px
        inset-block-start: 0px
        inset-inline-end: 0px
        inset-inline-start: 0px
        left: 0px
        line-height: 30.08px
        min-block-size: auto
        min-height: auto
        min-inline-size: auto
        min-width: auto
        position: relative
        right: 0px
        row-rule-color: rgb(51, 51, 51)
        text-decoration-color: rgb(51, 51, 51)
        text-emphasis-color: rgb(51, 51, 51)
        top: 0px
        transform-origin: 303.181px 313.894px
        width: 606.362px
        -webkit-locale: "en"
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <div>
          block-size: 361.263px
          border-block-end-color: rgb(51, 51, 51)
          border-block-start-color: rgb(51, 51, 51)
          border-bottom-color: rgb(51, 51, 51)
          border-inline-end-color: rgb(51, 51, 51)
          border-inline-start-color: rgb(51, 51, 51)
          border-left-color: rgb(51, 51, 51)
          border-right-color: rgb(51, 51, 51)
          border-top-color: rgb(51, 51, 51)
          box-sizing: border-box
          clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
          color: rgb(51, 51, 51)
          column-rule-color: rgb(51, 51, 51)
          font-family: neue-haas-grotesk-display
          height: 361.263px
          inline-size: 685.188px
          line-height: 30.08px
          margin-inline-start: -78.825px
          margin-left: -78.825px
          row-rule-color: rgb(51, 51, 51)
          text-decoration-color: rgb(51, 51, 51)
          text-emphasis-color: rgb(51, 51, 51)
          transform: matrix(1, 0, 0, 1, 0, 0)
          transform-origin: 342.594px 180.631px
          width: 685.188px
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          <img>
            aspect-ratio: auto 541 / 320
            block-size: 361.263px
            border-block-end-color: rgb(51, 51, 51)
            border-block-start-color: rgb(51, 51, 51)
            border-bottom-color: rgb(51, 51, 51)
            border-inline-end-color: rgb(51, 51, 51)
            border-inline-start-color: rgb(51, 51, 51)
            border-left-color: rgb(51, 51, 51)
            border-right-color: rgb(51, 51, 51)
            border-top-color: rgb(51, 51, 51)
            box-sizing: border-box
            color: rgb(51, 51, 51)
            column-rule-color: rgb(51, 51, 51)
            font-family: neue-haas-grotesk-display
            height: 361.263px
            inline-size: 609.812px
            line-height: 30.08px
            max-block-size: 100%
            max-height: 100%
            max-inline-size: 100%
            max-width: 100%
            row-rule-color: rgb(51, 51, 51)
            text-decoration-color: rgb(51, 51, 51)
            text-emphasis-color: rgb(51, 51, 51)
            transform-origin: 304.906px 180.631px
            vertical-align: middle
            width: 609.812px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            [IMG] src="https://www.naffco.com/media/home_page/Rectangle_106.jpeg" 633x375
        <div>
          background-color: rgb(176, 28, 18)
          block-size: 346.388px
          border-block-end-color: rgb(255, 255, 255)
          border-block-start-color: rgb(255, 255, 255)
          border-bottom-color: rgb(255, 255, 255)
          border-inline-end-color: rgb(255, 255, 255)
          border-inline-start-color: rgb(255, 255, 255)
          border-left-color: rgb(255, 255, 255)
          border-right-color: rgb(255, 255, 255)
          border-top-color: rgb(255, 255, 255)
          bottom: 0px
          box-sizing: border-box
          color: rgb(255, 255, 255)
          column-rule-color: rgb(255, 255, 255)
          font-family: neue-haas-grotesk-display
          height: 346.388px
          inline-size: 606.362px
          inset-block-end: 0px
          inset-block-start: 0px
          inset-inline-end: 0px
          inset-inline-start: 0px
          left: 0px
          line-height: 30.08px
          margin-block-start: -79.872px
          margin-top: -79.872px
          padding-block-end: 39.936px
          padding-block-start: 87.8592px
          padding-bottom: 39.936px
          padding-inline-end: 87.8592px
          padding-inline-start: 87.8592px
          padding-left: 87.8592px
          padding-right: 87.8592px
          padding-top: 87.8592px
          position: relative
          right: 0px
          row-rule-color: rgb(255, 255, 255)
          text-decoration-color: rgb(255, 255, 255)
          text-emphasis-color: rgb(255, 255, 255)
          top: 0px
          transform-origin: 303.181px 173.194px
          width: 606.362px
          z-index: -1
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          <div>
            block-size: 55.2px
            border-block-end-color: rgb(26, 26, 26)
            border-block-start-color: rgb(26, 26, 26)
            border-bottom-color: rgb(26, 26, 26)
            border-inline-end-color: rgb(26, 26, 26)
            border-inline-start-color: rgb(26, 26, 26)
            border-left-color: rgb(26, 26, 26)
            border-right-color: rgb(26, 26, 26)
            border-top-color: rgb(26, 26, 26)
            box-sizing: border-box
            clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
            color: rgb(26, 26, 26)
            column-rule-color: rgb(26, 26, 26)
            font-family: neue-haas-grotesk-display, sans-serif
            font-size: 46px
            font-weight: 700
            height: 55.2px
            inline-size: 430.663px
            line-height: 55.2px
            margin-block-end: 15.9744px
            margin-block-start: 15.9744px
            margin-bottom: 15.9744px
            margin-top: 15.9744px
            row-rule-color: rgb(26, 26, 26)
            text-decoration-color: rgb(26, 26, 26)
            text-emphasis-color: rgb(26, 26, 26)
            transform: matrix(1, 0, 0, 1, 0, 0)
            transform-origin: 215.331px 27.6px
            width: 430.663px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <img>
              block-size: 24px
              border-block-end-color: rgb(26, 26, 26)
              border-block-start-color: rgb(26, 26, 26)
              border-bottom-color: rgb(26, 26, 26)
              border-inline-end-color: rgb(26, 26, 26)
              border-inline-start-color: rgb(26, 26, 26)
              border-left-color: rgb(26, 26, 26)
              border-right-color: rgb(26, 26, 26)
              border-top-color: rgb(26, 26, 26)
              box-sizing: border-box
              color: rgb(26, 26, 26)
              column-rule-color: rgb(26, 26, 26)
              font-family: neue-haas-grotesk-display, sans-serif
              font-size: 46px
              font-weight: 700
              height: 24px
              inline-size: 26px
              line-height: 55.2px
              max-block-size: 100%
              max-height: 100%
              max-inline-size: 100%
              max-width: 100%
              row-rule-color: rgb(26, 26, 26)
              text-decoration-color: rgb(26, 26, 26)
              text-emphasis-color: rgb(26, 26, 26)
              transform-origin: 13px 12px
              vertical-align: middle
              width: 26px
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
              [IMG] src="https://www.naffco.com/media/home_page/asset1_copy.png" 26x24
          <p> "Naffco enjoys a strong market position globally as a leading fire safety solution provider."
            block-size: 57.6px
            border-block-end-color: rgb(255, 255, 255)
            border-block-start-color: rgb(255, 255, 255)
            border-bottom-color: rgb(255, 255, 255)
            border-inline-end-color: rgb(255, 255, 255)
            border-inline-start-color: rgb(255, 255, 255)
            border-left-color: rgb(255, 255, 255)
            border-right-color: rgb(255, 255, 255)
            border-top-color: rgb(255, 255, 255)
            box-sizing: border-box
            clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
            color: rgb(255, 255, 255)
            column-rule-color: rgb(255, 255, 255)
            font-family: "Public Sans"
            font-size: 19.2px
            font-style: italic
            font-weight: 500
            height: 57.6px
            inline-size: 430.663px
            line-height: 28.8px
            margin-block-end: 15.9744px
            margin-block-start: 0px
            margin-bottom: 15.9744px
            margin-top: 0px
            row-rule-color: rgb(255, 255, 255)
            text-decoration-color: rgb(255, 255, 255)
            text-emphasis-color: rgb(255, 255, 255)
            transform: matrix(1, 0, 0, 1, 0, 0)
            transform-origin: 215.331px 28.8px
            width: 430.663px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          <ul>
            block-size: 47.925px
            border-block-end-color: rgb(255, 255, 255)
            border-block-start-color: rgb(255, 255, 255)
            border-bottom-color: rgb(255, 255, 255)
            border-inline-end-color: rgb(255, 255, 255)
            border-inline-start-color: rgb(255, 255, 255)
            border-left-color: rgb(255, 255, 255)
            border-right-color: rgb(255, 255, 255)
            border-top-color: rgb(255, 255, 255)
            box-sizing: border-box
            color: rgb(255, 255, 255)
            column-rule-color: rgb(255, 255, 255)
            font-family: neue-haas-grotesk-display
            height: 47.925px
            inline-size: 430.663px
            line-height: 30.08px
            list-style-type: none
            margin-block-end: 10px
            margin-block-start: 0px
            margin-bottom: 10px
            margin-top: 0px
            padding-inline-start: 0px
            padding-left: 0px
            row-rule-color: rgb(255, 255, 255)
            text-decoration-color: rgb(255, 255, 255)
            text-emphasis-color: rgb(255, 255, 255)
            transform-origin: 215.331px 23.9625px
            width: 430.663px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <li> "Eng. Khalid Al Khatib"
              block-size: 23.9625px
              border-block-end-color: rgb(255, 255, 255)
              border-block-start-color: rgb(255, 255, 255)
              border-bottom-color: rgb(255, 255, 255)
              border-inline-end-color: rgb(255, 255, 255)
              border-inline-start-color: rgb(255, 255, 255)
              border-left-color: rgb(255, 255, 255)
              border-right-color: rgb(255, 255, 255)
              border-top-color: rgb(255, 255, 255)
              box-sizing: border-box
              clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
              color: rgb(255, 255, 255)
              column-rule-color: rgb(255, 255, 255)
              font-family: "Public Sans"
              font-size: 12.7488px
              height: 23.9625px
              inline-size: 430.663px
              line-height: 23.9677px
              list-style-position: outside
              list-style-type: none
              row-rule-color: rgb(255, 255, 255)
              text-decoration-color: rgb(255, 255, 255)
              text-emphasis-color: rgb(255, 255, 255)
              transform: matrix(1, 0, 0, 1, 0, 0)
              transform-origin: 215.331px 11.9812px
              width: 430.663px
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <li> "Chief Executive Officer - NAFFCO Group"
              block-size: 23.9625px
              border-block-end-color: rgb(255, 255, 255)
              border-block-start-color: rgb(255, 255, 255)
              border-bottom-color: rgb(255, 255, 255)
              border-inline-end-color: rgb(255, 255, 255)
              border-inline-start-color: rgb(255, 255, 255)
              border-left-color: rgb(255, 255, 255)
              border-right-color: rgb(255, 255, 255)
              border-top-color: rgb(255, 255, 255)
              box-sizing: border-box
              clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
              color: rgb(255, 255, 255)
              column-rule-color: rgb(255, 255, 255)
              font-family: "Public Sans"
              font-size: 12.7488px
              height: 23.9625px
              inline-size: 430.663px
              line-height: 23.9677px
              list-style-position: outside
              list-style-type: none
              row-rule-color: rgb(255, 255, 255)
              text-decoration-color: rgb(255, 255, 255)
              text-emphasis-color: rgb(255, 255, 255)
              transform: matrix(1, 0, 0, 1, 0, 0)
              transform-origin: 215.331px 11.9812px
              width: 430.663px
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
      <div>
        block-size: 627.787px
        border-block-end-color: rgb(51, 51, 51)
        border-block-start-color: rgb(51, 51, 51)
        border-bottom-color: rgb(51, 51, 51)
        border-inline-end-color: rgb(51, 51, 51)
        border-inline-start-color: rgb(51, 51, 51)
        border-left-color: rgb(51, 51, 51)
        border-right-color: rgb(51, 51, 51)
        border-top-color: rgb(51, 51, 51)
        box-sizing: border-box
        color: rgb(51, 51, 51)
        column-rule-color: rgb(51, 51, 51)
        font-family: neue-haas-grotesk-display
        height: 627.787px
        inline-size: 756.25px
        line-height: 30.08px
        min-block-size: auto
        min-height: auto
        min-inline-size: auto
        min-width: auto
        row-rule-color: rgb(51, 51, 51)
        text-decoration-color: rgb(51, 51, 51)
        text-emphasis-color: rgb(51, 51, 51)
        transform-origin: 378.125px 313.894px
        width: 756.25px
        -webkit-locale: "en"
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <div>
          block-size: 109.162px
          border-block-end-color: rgb(51, 51, 51)
          border-block-start-color: rgb(51, 51, 51)
          border-bottom-color: rgb(51, 51, 51)
          border-inline-end-color: rgb(51, 51, 51)
          border-inline-start-color: rgb(51, 51, 51)
          border-left-color: rgb(51, 51, 51)
          border-right-color: rgb(51, 51, 51)
          border-top-color: rgb(51, 51, 51)
          box-sizing: border-box
          clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
          color: rgb(51, 51, 51)
          column-rule-color: rgb(51, 51, 51)
          font-family: neue-haas-grotesk-display
          height: 109.162px
          inline-size: 756.25px
          line-height: 30.08px
          margin-block-end: 72.4992px
          margin-block-start: 72.4992px
          margin-bottom: 72.4992px
          margin-top: 72.4992px
          padding-inline-end: 76.8px
          padding-right: 76.8px
          row-rule-color: rgb(51, 51, 51)
          text-decoration-color: rgb(51, 51, 51)
          text-emphasis-color: rgb(51, 51, 51)
          transform: matrix(1, 0, 0, 1, 0, 0)
          transform-origin: 378.125px 54.5812px
          width: 756.25px
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          <img>
            block-size: 109.162px
            border-block-end-color: rgb(51, 51, 51)
            border-block-start-color: rgb(51, 51, 51)
            border-bottom-color: rgb(51, 51, 51)
            border-inline-end-color: rgb(51, 51, 51)
            border-inline-start-color: rgb(51, 51, 51)
            border-left-color: rgb(51, 51, 51)
            border-right-color: rgb(51, 51, 51)
            border-top-color: rgb(51, 51, 51)
            box-sizing: border-box
            color: rgb(51, 51, 51)
            column-rule-color: rgb(51, 51, 51)
            font-family: neue-haas-grotesk-display
            height: 109.162px
            inline-size: 679.45px
            line-height: 30.08px
            max-block-size: 100%
            max-height: 100%
            max-inline-size: 100%
            max-width: 100%
            opacity: 0.9
            row-rule-color: rgb(51, 51, 51)
            text-decoration-color: rgb(51, 51, 51)
            text-emphasis-color: rgb(51, 51, 51)
            transform-origin: 339.725px 54.5812px
            vertical-align: middle
            width: 679.45px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            [IMG] src="https://www.naffco.com/media/cms-page/info-naffco-2026_1.png" 1500x241
        <div>
          border-block-end-color: rgb(51, 51, 51)
          border-block-start-color: rgb(51, 51, 51)
          border-bottom-color: rgb(51, 51, 51)
          border-inline-end-color: rgb(51, 51, 51)
          border-inline-start-color: rgb(51, 51, 51)
          border-left-color: rgb(51, 51, 51)
          border-right-color: rgb(51, 51, 51)
          border-top-color: rgb(51, 51, 51)
          box-sizing: border-box
          clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
          color: rgb(51, 51, 51)
          column-rule-color: rgb(51, 51, 51)
          font-family: neue-haas-grotesk-display
          inline-size: 756.25px
          line-height: 30.08px
          margin-block-end: 72.4992px
          margin-block-start: 72.4992px
          margin-bottom: 72.4992px
          margin-top: 72.4992px
          padding-inline-end: 76.8px
          padding-right: 76.8px
          row-rule-color: rgb(51, 51, 51)
          text-decoration-color: rgb(51, 51, 51)
          text-emphasis-color: rgb(51, 51, 51)
          transform: matrix(1, 0, 0, 1, 0, 0)
          transform-origin: 378.125px 0px
          width: 756.25px
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <div>
          block-size: 289.362px
          border-block-end-color: rgb(51, 51, 51)
          border-block-start-color: rgb(51, 51, 51)
          border-bottom-color: rgb(51, 51, 51)
          border-inline-end-color: rgb(51, 51, 51)
          border-inline-start-color: rgb(51, 51, 51)
          border-left-color: rgb(51, 51, 51)
          border-right-color: rgb(51, 51, 51)
          border-top-color: rgb(51, 51, 51)
          box-sizing: border-box
          color: rgb(51, 51, 51)
          column-rule-color: rgb(51, 51, 51)
          font-family: neue-haas-grotesk-display
          height: 289.362px
          inline-size: 756.25px
          line-height: 30.08px
          padding-inline-end: 66.048px
          padding-inline-start: 126.259px
          padding-left: 126.259px
          padding-right: 66.048px
          row-rule-color: rgb(51, 51, 51)
          text-decoration-color: rgb(51, 51, 51)
          text-emphasis-color: rgb(51, 51, 51)
          transform-origin: 378.125px 144.681px
          width: 756.25px
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          <div> "Serving over – Passion to Protect"
            block-size: 110.4px
            border-block-end-color: rgb(26, 26, 26)
            border-block-start-color: rgb(26, 26, 26)
            border-bottom-color: rgb(26, 26, 26)
            border-inline-end-color: rgb(26, 26, 26)
            border-inline-start-color: rgb(26, 26, 26)
            border-left-color: rgb(26, 26, 26)
            border-right-color: rgb(26, 26, 26)
            border-top-color: rgb(26, 26, 26)
            box-sizing: border-box
            clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
            color: rgb(26, 26, 26)
            column-rule-color: rgb(26, 26, 26)
            font-family: neue-haas-grotesk-display, sans-serif
            font-size: 46px
            font-weight: 700
            height: 110.4px
            inline-size: 563.963px
            line-height: 55.2px
            margin-block-end: 15.9744px
            margin-block-start: 15.9744px
            margin-bottom: 15.9744px
            margin-top: 15.9744px
            row-rule-color: rgb(26, 26, 26)
            text-decoration-color: rgb(26, 26, 26)
            text-emphasis-color: rgb(26, 26, 26)
            transform: matrix(1, 0, 0, 1, 0, 0)
            transform-origin: 281.981px 55.2px
            width: 563.963px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <strong> "100 countries"
              border-block-end-color: rgb(176, 28, 18)
              border-block-start-color: rgb(176, 28, 18)
              border-bottom-color: rgb(176, 28, 18)
              border-inline-end-color: rgb(176, 28, 18)
              border-inline-start-color: rgb(176, 28, 18)
              border-left-color: rgb(176, 28, 18)
              border-right-color: rgb(176, 28, 18)
              border-top-color: rgb(176, 28, 18)
              box-sizing: border-box
              color: rgb(176, 28, 18)
              column-rule-color: rgb(176, 28, 18)
              font-family: neue-haas-grotesk-display, sans-serif
              font-size: 46px
              line-height: 55.2px
              row-rule-color: rgb(176, 28, 18)
              text-decoration-color: rgb(176, 28, 18)
              text-emphasis-color: rgb(176, 28, 18)
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          <div>
            block-size: 163px
            border-block-end-color: rgb(51, 51, 51)
            border-block-start-color: rgb(51, 51, 51)
            border-bottom-color: rgb(51, 51, 51)
            border-inline-end-color: rgb(51, 51, 51)
            border-inline-start-color: rgb(51, 51, 51)
            border-left-color: rgb(51, 51, 51)
            border-right-color: rgb(51, 51, 51)
            border-top-color: rgb(51, 51, 51)
            box-sizing: border-box
            color: rgb(51, 51, 51)
            column-rule-color: rgb(51, 51, 51)
            font-family: neue-haas-grotesk-display
            height: 163px
            inline-size: 563.963px
            line-height: 30.08px
            row-rule-color: rgb(51, 51, 51)
            text-decoration-color: rgb(51, 51, 51)
            text-emphasis-color: rgb(51, 51, 51)
            transform-origin: 281.981px 81.5px
            width: 563.963px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <p> "Driven by our passion to protect, NAFFCO innovates to protect and save lives every day on a global scale."
              block-size: 51px
              border-block-end-color: rgb(26, 26, 26)
              border-block-start-color: rgb(26, 26, 26)
              border-bottom-color: rgb(26, 26, 26)
              border-inline-end-color: rgb(26, 26, 26)
              border-inline-start-color: rgb(26, 26, 26)
              border-left-color: rgb(26, 26, 26)
              border-right-color: rgb(26, 26, 26)
              border-top-color: rgb(26, 26, 26)
              box-sizing: border-box
              clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
              color: rgb(26, 26, 26)
              column-rule-color: rgb(26, 26, 26)
              font-family: neue-haas-grotesk-text, sans-serif
              font-size: 12.7488px
              height: 51px
              inline-size: 563.963px
              letter-spacing: 0.6px
              line-height: 25.4976px
              margin-block-end: 10px
              margin-block-start: 0px
              margin-bottom: 10px
              margin-top: 0px
              row-rule-color: rgb(26, 26, 26)
              text-align: justify
              text-decoration-color: rgb(26, 26, 26)
              text-emphasis-color: rgb(26, 26, 26)
              transform: matrix(1, 0, 0, 1, 0, 0)
              transform-origin: 281.981px 25.5px
              width: 563.963px
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <p> "Our high-quality products are crafted to safeguard lives, environment and property across key industries, including residential and commercial facilities, oil and gas refineries, airports and aviation..."
              block-size: 102px
              border-block-end-color: rgb(26, 26, 26)
              border-block-start-color: rgb(26, 26, 26)
              border-bottom-color: rgb(26, 26, 26)
              border-inline-end-color: rgb(26, 26, 26)
              border-inline-start-color: rgb(26, 26, 26)
              border-left-color: rgb(26, 26, 26)
              border-right-color: rgb(26, 26, 26)
              border-top-color: rgb(26, 26, 26)
              box-sizing: border-box
              clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
              color: rgb(26, 26, 26)
              column-rule-color: rgb(26, 26, 26)
              font-family: neue-haas-grotesk-text, sans-serif
              font-size: 12.7488px
              height: 102px
              inline-size: 563.963px
              letter-spacing: 0.6px
              line-height: 25.4976px
              margin-block-end: 10px
              margin-block-start: 0px
              margin-bottom: 10px
              margin-top: 0px
              row-rule-color: rgb(26, 26, 26)
              text-align: justify
              text-decoration-color: rgb(26, 26, 26)
              text-emphasis-color: rgb(26, 26, 26)
              transform: matrix(1, 0, 0, 1, 0, 0)
              transform-origin: 281.981px 51px
              width: 563.963px
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)

## Tailwind Draft

Use this as a starting point. The spec values above take priority when they conflict.

```tsx
export default function CopiedComponent() {
  return (
    <div className="bottom-0 text-[#333333] h-[1011.79px] left-0 relative right-0 top-0 w-[1520.8px] z-[9]">
      <div className="text-[#333333] h-[1011.79px] ml-[79.0875px] mr-[79.0875px] max-w-[89.6%] w-[1362.62px]">
        <div className="text-[#333333] flex h-96 w-[1362.62px]">
          <div className="bottom-0 text-[#333333] h-96 left-0 min-w-[auto] relative right-0 top-0 w-[681.312px]">
            <div className="text-[#333333] h-[342.4px] w-[681.312px]">
              <div className="bottom-0 text-[#333333] h-[342.4px] left-0 mr-[83.0976px] pb-[44.9625px] pr-5 relative right-0 top-0 w-[453.087px]">
                <div className="text-[#1a1a1a] text-[36.7104px] h-[69.0125px] mb-[19.968px] mt-[19.968px] text-justify w-[433.087px]" />
                <p className="text-[#1a1a1a] text-[12.7488px] h-[178.5px] tracking-[0.6px] mb-2.5 mt-0 text-justify w-[433.087px]">
                  Headquartered in Dubai, NAFFCO FZCO is among the world’s leading producers and suppliers of top-tier firefighting equipment, fire protection systems, fire alarms, security and safety engineering syste...
                </p>
              </div>
              <div className="items-center bg-[#f1f2f4] bottom-0 text-[#333333] flex h-48 left-[529.388px] pb-[45.4656px] pl-[45.4656px] pr-[45.4656px] pt-[45.4656px] absolute right-0 text-center top-48 w-[151.925px]">
                <img src="https://www.naffco.com/media/naffco_logo.jpg" alt="" width={1200} height={1200} className="text-[#333333] block h-[60px] max-w-[100%] min-w-[auto] text-center w-[61px]" />
              </div>
            </div>
          </div>
          <div className="bottom-0 text-[#333333] h-96 left-0 min-w-[auto] relative right-0 top-0 w-[681.312px]">
            <div className="bottom-0 text-[#333333] h-96 left-0 relative right-0 top-0 w-[307.263px]">
              <div className="bg-[#b01c12] bottom-48 text-[#ffffff] text-[28.7232px] h-48 left-0 pb-[37.4784px] pt-[7.9872px] absolute right-0 text-center top-0 w-[307.263px]">
                years
                <strong className="text-[#ffffff] text-[75.8784px] text-center">
                  30+
                </strong>
              </div>
              <div className="bottom-0 text-[#b01c12] text-[19.2px] font-semibold h-48 left-0 pb-[35.1744px] pl-[41.472px] pr-[41.472px] pt-[35.1744px] absolute right-0 top-48 w-[307.263px]">
                Keeping you safe and your property secure is our business.
                <br className="text-[#b01c12] text-[19.2px] font-semibold" />
              </div>
            </div>
            <div className="bottom-0 text-[#333333] h-96 left-0 mr-[-79.025px] relative right-0 top-0 w-[453.062px]">
              <img src="https://www.naffco.com/media/cms-page/NAFFCO_CEO_and_Group_Managing_Directors.jpg" alt="" width={2335} height={1536} className="text-[#333333] h-96 max-w-[100%] w-[453.062px]" />
            </div>
          </div>
        </div>
        <div className="text-[#333333] flex h-[627.787px] w-[1362.62px]">
          <div className="bottom-0 text-[#333333] h-[627.787px] left-0 min-w-[auto] relative right-0 top-0 w-[606.362px]">
            <div className="text-[#333333] h-[361.263px] ml-[-78.825px] w-[685.188px]">
              <img src="https://www.naffco.com/media/home_page/Rectangle_106.jpeg" alt="" width={633} height={375} className="text-[#333333] h-[361.263px] max-w-[100%] w-[609.812px]" />
            </div>
            <div className="bg-[#b01c12] bottom-0 text-[#ffffff] h-[346.388px] left-0 mt-[-79.872px] pb-[39.936px] pl-[87.8592px] pr-[87.8592px] pt-[87.8592px] relative right-0 top-0 w-[606.362px] z-[-1]">
              <div className="text-[#1a1a1a] text-[46px] font-bold h-[55.2px] mb-[15.9744px] mt-[15.9744px] w-[430.663px]">
                <img src="https://www.naffco.com/media/home_page/asset1_copy.png" alt="" width={26} height={24} className="text-[#1a1a1a] text-[46px] font-bold h-6 max-w-[100%] w-[26px]" />
              </div>
              <p className="text-[#ffffff] text-[19.2px] font-medium h-[57.6px] mb-[15.9744px] mt-0 w-[430.663px]">
                Naffco enjoys a strong market position globally as a leading fire safety solution provider.
              </p>
              <ul className="text-[#ffffff] h-[47.925px] mb-2.5 mt-0 pl-0 w-[430.663px]">
                <li className="text-[#ffffff] text-[12.7488px] h-[23.9625px] w-[430.663px]">
                  Eng. Khalid Al Khatib
                </li>
                <li className="text-[#ffffff] text-[12.7488px] h-[23.9625px] w-[430.663px]">
                  Chief Executive Officer - NAFFCO Group
                </li>
              </ul>
            </div>
          </div>
          <div className="text-[#333333] h-[627.787px] min-w-[auto] w-[756.25px]">
            <div className="text-[#333333] h-[109.162px] mb-[72.4992px] mt-[72.4992px] pr-[76.8px] w-[756.25px]">
              <img src="https://www.naffco.com/media/cms-page/info-naffco-2026_1.png" alt="" width={1500} height={241} className="text-[#333333] h-[109.162px] max-w-[100%] opacity-90 w-[679.45px]" />
            </div>
            <div className="text-[#333333] mb-[72.4992px] mt-[72.4992px] pr-[76.8px] w-[756.25px]" />
            <div className="text-[#333333] h-[289.362px] pl-[126.259px] pr-[66.048px] w-[756.25px]">
              <div className="text-[#1a1a1a] text-[46px] font-bold h-[110.4px] mb-[15.9744px] mt-[15.9744px] w-[563.963px]">
                Serving over – Passion to Protect
                <strong className="text-[#b01c12] text-[46px]">
                  100 countries
                </strong>
              </div>
              <div className="text-[#333333] h-[163px] w-[563.963px]">
                <p className="text-[#1a1a1a] text-[12.7488px] h-[51px] tracking-[0.6px] mb-2.5 mt-0 text-justify w-[563.963px]">
                  Driven by our passion to protect, NAFFCO innovates to protect and save lives every day on a global scale.
                </p>
                <p className="text-[#1a1a1a] text-[12.7488px] h-[102px] tracking-[0.6px] mb-2.5 mt-0 text-justify w-[563.963px]">
                  Our high-quality products are crafted to safeguard lives, environment and property across key industries, including residential and commercial facilities, oil and gas refineries, airports and aviation...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
```

> Note: Interaction states (hover, focus, active) are available with Copy UI Pro.

> Note: Responsive breakpoint overrides are available with Copy UI Pro.

> Note: Full design token palette is available with Copy UI Pro.




You are receiving a precise UI design specification extracted from a live webpage by Copy UI. Your job is to reproduce this component **exactly** as described.

## Instructions

1. **Match every visual detail.** Use the exact hex colors, font families, spacing values, border radii, and shadows from the token palette and node styles below. Do not substitute with "close enough" values.
2. **Follow the element tree structure.** The tree shows the DOM hierarchy with only the styles that differ from browser defaults. Reconstruct it faithfully.
3. **Implement interaction states.** When `states` are listed on a node (hover, focus, active), apply them with the correct pseudo-class.
4. **Handle responsive overrides.** When `media` entries are present, wrap those styles in the corresponding breakpoint.
5. **Use the Tailwind draft as a starting point** if one is provided, but prioritize the spec values when they conflict.
6. **SVGs:** inline them directly. Every SVG must have a <title> element for accessibility.
7. **Images:** use the provided src and dimensions.
8. **Output a single React component** using TypeScript and Tailwind CSS unless the user specifies otherwise.

---


## Design Tokens

### Colors
  #333333 (used 273x)
  #ffffff (used 70x)
  #242424 (used 3x)
  #b01c12 (used 1x)

### Fonts
  neue-haas-grotesk-display (used 24x)
  Public Sans (used 3x)

### Spacing
  10px (used 16x)
  23px (used 12x)
  79.0875px (used 8x)
  50px (used 4x)
  11px (used 4x)
  15px (used 4x)
  31.3375px (used 4x)
  114.05px (used 2x)
  -83.6375px (used 2x)
  155.904px (used 2x)
  20px (used 2x)
  400.663px (used 2x)
  521.963px (used 2x)

### Border Radii
  50px (used 32x)

## Element Tree
Source: https://www.naffco.com/
Nodes: 27

<div>
  block-size: 1136.4px
  border-block-end-color: rgb(51, 51, 51)
  border-block-start-color: rgb(51, 51, 51)
  border-bottom-color: rgb(51, 51, 51)
  border-inline-end-color: rgb(51, 51, 51)
  border-inline-start-color: rgb(51, 51, 51)
  border-left-color: rgb(51, 51, 51)
  border-right-color: rgb(51, 51, 51)
  border-top-color: rgb(51, 51, 51)
  bottom: 0px
  box-sizing: border-box
  color: rgb(51, 51, 51)
  column-rule-color: rgb(51, 51, 51)
  font-family: neue-haas-grotesk-display
  height: 1136.4px
  inline-size: 1520.8px
  inset-block-end: 0px
  inset-block-start: 0px
  inset-inline-end: 0px
  inset-inline-start: 0px
  left: 0px
  line-height: 30.08px
  margin-block-end: 114.05px
  margin-block-start: -83.6375px
  margin-bottom: 114.05px
  margin-top: -83.6375px
  padding-block-start: 155.904px
  padding-top: 155.904px
  position: relative
  right: 0px
  row-rule-color: rgb(51, 51, 51)
  text-decoration-color: rgb(51, 51, 51)
  text-emphasis-color: rgb(51, 51, 51)
  top: 0px
  transform-origin: 760.4px 568.2px
  width: 1520.8px
  -webkit-locale: "en"
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
  <div>
    block-size: 980.5px
    border-block-end-color: rgb(51, 51, 51)
    border-block-start-color: rgb(51, 51, 51)
    border-bottom-color: rgb(51, 51, 51)
    border-inline-end-color: rgb(51, 51, 51)
    border-inline-start-color: rgb(51, 51, 51)
    border-left-color: rgb(51, 51, 51)
    border-right-color: rgb(51, 51, 51)
    border-top-color: rgb(51, 51, 51)
    box-sizing: border-box
    color: rgb(51, 51, 51)
    column-rule-color: rgb(51, 51, 51)
    font-family: neue-haas-grotesk-display
    height: 980.5px
    inline-size: 1362.62px
    line-height: 30.08px
    margin-inline-end: 79.0875px
    margin-inline-start: 79.0875px
    margin-left: 79.0875px
    margin-right: 79.0875px
    max-inline-size: 89.6%
    max-width: 89.6%
    row-rule-color: rgb(51, 51, 51)
    text-decoration-color: rgb(51, 51, 51)
    text-emphasis-color: rgb(51, 51, 51)
    transform-origin: 681.312px 490.25px
    width: 1362.62px
    -webkit-locale: "en"
    -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
    ::before {
      content: " "
      display: table
      position: static
      width: 0px
      height: 0px
      background: rgba(0, 0, 0, 0) none repeat scroll 0% 0% / auto padding-box border-box
      background-color: rgba(0, 0, 0, 0)
      border: 0px none rgb(51, 51, 51)
      border-radius: 0px
      color: rgb(51, 51, 51)
      font-size: 16px
      opacity: 1
    }
    ::after {
      content: " "
      display: table
      position: static
      width: 0px
      height: 0px
      background: rgba(0, 0, 0, 0) none repeat scroll 0% 0% / auto padding-box border-box
      background-color: rgba(0, 0, 0, 0)
      border: 0px none rgb(51, 51, 51)
      border-radius: 0px
      color: rgb(51, 51, 51)
      font-size: 16px
      opacity: 1
    }
    <div>
      border-block-end-color: rgb(51, 51, 51)
      border-block-start-color: rgb(51, 51, 51)
      border-bottom-color: rgb(51, 51, 51)
      border-inline-end-color: rgb(51, 51, 51)
      border-inline-start-color: rgb(51, 51, 51)
      border-left-color: rgb(51, 51, 51)
      border-right-color: rgb(51, 51, 51)
      border-top-color: rgb(51, 51, 51)
      box-sizing: border-box
      color: rgb(51, 51, 51)
      column-rule-color: rgb(51, 51, 51)
      font-family: neue-haas-grotesk-display
      inline-size: 1362.62px
      line-height: 30.08px
      row-rule-color: rgb(51, 51, 51)
      text-decoration-color: rgb(51, 51, 51)
      text-emphasis-color: rgb(51, 51, 51)
      transform-origin: 681.312px 0px
      width: 1362.62px
      -webkit-locale: "en"
      -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
      <div> "Keep"
        block-size: 69.0125px
        border-block-end-color: rgb(255, 255, 255)
        border-block-start-color: rgb(255, 255, 255)
        border-bottom-color: rgb(255, 255, 255)
        border-inline-end-color: rgb(255, 255, 255)
        border-inline-start-color: rgb(255, 255, 255)
        border-left-color: rgb(255, 255, 255)
        border-right-color: rgb(255, 255, 255)
        border-top-color: rgb(255, 255, 255)
        box-sizing: border-box
        clip-path: polygon(0px 0px, 100% 0px, 100% 100%, 0% 100%)
        color: rgb(255, 255, 255)
        column-rule-color: rgb(255, 255, 255)
        float: left
        font-family: neue-haas-grotesk-display
        font-size: 36.7104px
        height: 69.0125px
        inline-size: 249.413px
        line-height: 69.0155px
        row-rule-color: rgb(255, 255, 255)
        text-decoration-color: rgb(255, 255, 255)
        text-emphasis-color: rgb(255, 255, 255)
        transform: matrix(1, 0, 0, 1, 0, 0)
        transform-origin: 124.706px 34.5062px
        width: 249.413px
        -webkit-locale: "en"
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <b> "up to date"
          border-block-end-color: rgb(255, 255, 255)
          border-block-start-color: rgb(255, 255, 255)
          border-bottom-color: rgb(255, 255, 255)
          border-inline-end-color: rgb(255, 255, 255)
          border-inline-start-color: rgb(255, 255, 255)
          border-left-color: rgb(255, 255, 255)
          border-right-color: rgb(255, 255, 255)
          border-top-color: rgb(255, 255, 255)
          box-sizing: border-box
          color: rgb(255, 255, 255)
          column-rule-color: rgb(255, 255, 255)
          font-family: neue-haas-grotesk-display
          font-size: 36.7104px
          line-height: 69.0155px
          row-rule-color: rgb(255, 255, 255)
          text-decoration-color: rgb(255, 255, 255)
          text-emphasis-color: rgb(255, 255, 255)
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
      <div>
        block-size: 59.275px
        border-block-end-color: rgb(51, 51, 51)
        border-block-start-color: rgb(51, 51, 51)
        border-bottom-color: rgb(51, 51, 51)
        border-inline-end-color: rgb(51, 51, 51)
        border-inline-start-color: rgb(51, 51, 51)
        border-left-color: rgb(51, 51, 51)
        border-right-color: rgb(51, 51, 51)
        border-top-color: rgb(51, 51, 51)
        box-sizing: border-box
        color: rgb(51, 51, 51)
        column-rule-color: rgb(51, 51, 51)
        float: right
        font-family: neue-haas-grotesk-display
        height: 59.275px
        inline-size: 128.113px
        line-height: 30.08px
        overflow-block: hidden
        overflow-inline: hidden
        overflow-x: hidden
        overflow-y: hidden
        row-rule-color: rgb(51, 51, 51)
        text-decoration-color: rgb(51, 51, 51)
        text-emphasis-color: rgb(51, 51, 51)
        transform-origin: 64.0563px 29.6375px
        width: 128.113px
        -webkit-locale: "en"
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <a> "See All"
          align-items: center
          block-size: 50px
          border-block-end-color: rgba(0, 0, 0, 0)
          border-block-start-color: rgba(0, 0, 0, 0)
          border-bottom-color: rgba(0, 0, 0, 0)
          border-inline-end-color: rgba(0, 0, 0, 0)
          border-inline-start-color: rgba(0, 0, 0, 0)
          border-left-color: rgba(0, 0, 0, 0)
          border-right-color: rgba(0, 0, 0, 0)
          border-top-color: rgba(0, 0, 0, 0)
          bottom: 0px
          box-sizing: border-box
          color: rgb(255, 255, 255)
          column-rule-color: rgb(255, 255, 255)
          display: inline-block
          font-family: neue-haas-grotesk-display
          font-size: 17.664px
          font-weight: 300
          height: 50px
          inline-size: 128.113px
          inset-block-end: 0px
          inset-block-start: 0px
          inset-inline-end: 0px
          inset-inline-start: 0px
          left: 0px
          letter-spacing: 1px
          line-height: 50px
          overflow-block: hidden
          overflow-inline: hidden
          overflow-x: hidden
          overflow-y: hidden
          padding-inline-end: 50px
          padding-inline-start: 20px
          padding-left: 20px
          padding-right: 50px
          position: relative
          right: 0px
          row-rule-color: rgb(255, 255, 255)
          text-decoration-color: rgb(255, 255, 255)
          text-emphasis-color: rgb(255, 255, 255)
          top: 0px
          transform-origin: 64.0563px 25px
          width: 128.113px
          z-index: 999
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          ::after {
            content: ""
            display: block
            position: absolute
            top: 0px
            right: 20px
            bottom: 0px
            left: 76.3625px
            width: 16.75px
            height: 50px
            background: rgba(0, 0, 0, 0) none repeat scroll 0% 0% / auto padding-box border-box
            background-color: rgba(0, 0, 0, 0)
            border: 0px none rgb(255, 255, 255)
            border-radius: 0px
            color: rgb(255, 255, 255)
            font-size: 18px
            opacity: 1
          }
    <ul>
      background-color: rgb(36, 36, 36)
      block-size: 69.3px
      border-block-end-color: rgb(51, 51, 51)
      border-block-start-color: rgb(51, 51, 51)
      border-bottom-color: rgb(51, 51, 51)
      border-bottom-left-radius: 50px
      border-bottom-right-radius: 50px
      border-end-end-radius: 50px
      border-end-start-radius: 50px
      border-inline-end-color: rgb(51, 51, 51)
      border-inline-start-color: rgb(51, 51, 51)
      border-left-color: rgb(51, 51, 51)
      border-right-color: rgb(51, 51, 51)
      border-start-end-radius: 50px
      border-start-start-radius: 50px
      border-top-color: rgb(51, 51, 51)
      border-top-left-radius: 50px
      border-top-right-radius: 50px
      box-sizing: border-box
      color: rgb(51, 51, 51)
      column-rule-color: rgb(51, 51, 51)
      display: flex
      font-family: neue-haas-grotesk-display
      height: 69.3px
      inline-size: 440px
      justify-content: space-around
      line-height: 30.08px
      margin-block-end: 0px
      margin-block-start: 0px
      margin-bottom: 0px
      margin-inline-end: 400.663px
      margin-inline-start: 521.963px
      margin-left: 521.963px
      margin-right: 400.663px
      margin-top: 0px
      max-inline-size: 440px
      max-width: 440px
      padding-block-end: 11px
      padding-block-start: 11px
      padding-bottom: 11px
      padding-inline-end: 10px
      padding-inline-start: 10px
      padding-left: 10px
      padding-right: 10px
      padding-top: 11px
      row-rule-color: rgb(51, 51, 51)
      text-decoration-color: rgb(51, 51, 51)
      text-emphasis-color: rgb(51, 51, 51)
      transform-origin: 220px 34.65px
      width: 440px
      -webkit-locale: "en"
      -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
      <li>
        block-size: 47.3px
        border-block-end-color: rgb(51, 51, 51)
        border-block-start-color: rgb(51, 51, 51)
        border-bottom-color: rgb(51, 51, 51)
        border-inline-end-color: rgb(51, 51, 51)
        border-inline-start-color: rgb(51, 51, 51)
        border-left-color: rgb(51, 51, 51)
        border-right-color: rgb(51, 51, 51)
        border-top-color: rgb(51, 51, 51)
        box-sizing: border-box
        color: rgb(51, 51, 51)
        column-rule-color: rgb(51, 51, 51)
        display: block
        font-family: neue-haas-grotesk-display
        height: 47.3px
        inline-size: 100.512px
        line-height: 30.08px
        list-style-position: outside
        min-block-size: auto
        min-height: auto
        min-inline-size: auto
        min-width: auto
        row-rule-color: rgb(51, 51, 51)
        text-decoration-color: rgb(51, 51, 51)
        text-emphasis-color: rgb(51, 51, 51)
        transform-origin: 50.2562px 23.65px
        width: 100.512px
        -webkit-locale: "en"
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <a> "News"
          background-color: rgb(176, 28, 18)
          block-size: 47.3px
          border-block-end-color: rgb(255, 255, 255)
          border-block-start-color: rgb(255, 255, 255)
          border-bottom-color: rgb(255, 255, 255)
          border-bottom-left-radius: 50px
          border-bottom-right-radius: 50px
          border-end-end-radius: 50px
          border-end-start-radius: 50px
          border-inline-end-color: rgb(255, 255, 255)
          border-inline-start-color: rgb(255, 255, 255)
          border-left-color: rgb(255, 255, 255)
          border-right-color: rgb(255, 255, 255)
          border-start-end-radius: 50px
          border-start-start-radius: 50px
          border-top-color: rgb(255, 255, 255)
          border-top-left-radius: 50px
          border-top-right-radius: 50px
          box-sizing: border-box
          color: rgb(255, 255, 255)
          column-rule-color: rgb(255, 255, 255)
          display: block
          font-family: "Public Sans"
          font-size: 21px
          font-weight: 500
          height: 47.3px
          inline-size: 100.512px
          line-height: 27.3px
          padding-block-end: 10px
          padding-block-start: 10px
          padding-bottom: 10px
          padding-inline-end: 23px
          padding-inline-start: 23px
          padding-left: 23px
          padding-right: 23px
          padding-top: 10px
          row-rule-color: rgb(255, 255, 255)
          text-decoration-color: rgb(255, 255, 255)
          text-emphasis-color: rgb(255, 255, 255)
          transform-origin: 50.2562px 23.65px
          width: 100.512px
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
      <li>
        block-size: 47.3px
        border-block-end-color: rgb(51, 51, 51)
        border-block-start-color: rgb(51, 51, 51)
        border-bottom-color: rgb(51, 51, 51)
        border-inline-end-color: rgb(51, 51, 51)
        border-inline-start-color: rgb(51, 51, 51)
        border-left-color: rgb(51, 51, 51)
        border-right-color: rgb(51, 51, 51)
        border-top-color: rgb(51, 51, 51)
        box-sizing: border-box
        color: rgb(51, 51, 51)
        column-rule-color: rgb(51, 51, 51)
        display: block
        font-family: neue-haas-grotesk-display
        height: 47.3px
        inline-size: 112.012px
        line-height: 30.08px
        list-style-position: outside
        margin-inline-end: 15px
        margin-inline-start: 15px
        margin-left: 15px
        margin-right: 15px
        min-block-size: auto
        min-height: auto
        min-inline-size: auto
        min-width: auto
        row-rule-color: rgb(51, 51, 51)
        text-decoration-color: rgb(51, 51, 51)
        text-emphasis-color: rgb(51, 51, 51)
        transform-origin: 56.0062px 23.65px
        width: 112.012px
        -webkit-locale: "en"
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <a> "Events"
          background-color: rgb(36, 36, 36)
          block-size: 47.3px
          border-block-end-color: rgb(255, 255, 255)
          border-block-start-color: rgb(255, 255, 255)
          border-bottom-color: rgb(255, 255, 255)
          border-bottom-left-radius: 50px
          border-bottom-right-radius: 50px
          border-end-end-radius: 50px
          border-end-start-radius: 50px
          border-inline-end-color: rgb(255, 255, 255)
          border-inline-start-color: rgb(255, 255, 255)
          border-left-color: rgb(255, 255, 255)
          border-right-color: rgb(255, 255, 255)
          border-start-end-radius: 50px
          border-start-start-radius: 50px
          border-top-color: rgb(255, 255, 255)
          border-top-left-radius: 50px
          border-top-right-radius: 50px
          box-sizing: border-box
          color: rgb(255, 255, 255)
          column-rule-color: rgb(255, 255, 255)
          display: block
          font-family: "Public Sans"
          font-size: 21px
          font-weight: 500
          height: 47.3px
          inline-size: 112.012px
          line-height: 27.3px
          padding-block-end: 10px
          padding-block-start: 10px
          padding-bottom: 10px
          padding-inline-end: 23px
          padding-inline-start: 23px
          padding-left: 23px
          padding-right: 23px
          padding-top: 10px
          row-rule-color: rgb(255, 255, 255)
          text-decoration-color: rgb(255, 255, 255)
          text-emphasis-color: rgb(255, 255, 255)
          transform-origin: 56.0062px 23.65px
          width: 112.012px
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
      <li>
        block-size: 47.3px
        border-block-end-color: rgb(51, 51, 51)
        border-block-start-color: rgb(51, 51, 51)
        border-bottom-color: rgb(51, 51, 51)
        border-inline-end-color: rgb(51, 51, 51)
        border-inline-start-color: rgb(51, 51, 51)
        border-left-color: rgb(51, 51, 51)
        border-right-color: rgb(51, 51, 51)
        border-top-color: rgb(51, 51, 51)
        box-sizing: border-box
        color: rgb(51, 51, 51)
        column-rule-color: rgb(51, 51, 51)
        display: block
        font-family: neue-haas-grotesk-display
        height: 47.3px
        inline-size: 147.863px
        line-height: 30.08px
        list-style-position: outside
        min-block-size: auto
        min-height: auto
        min-inline-size: auto
        min-width: auto
        row-rule-color: rgb(51, 51, 51)
        text-decoration-color: rgb(51, 51, 51)
        text-emphasis-color: rgb(51, 51, 51)
        transform-origin: 73.9313px 23.65px
        width: 147.863px
        -webkit-locale: "en"
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <a> "Invitations"
          background-color: rgb(36, 36, 36)
          block-size: 47.3px
          border-block-end-color: rgb(255, 255, 255)
          border-block-start-color: rgb(255, 255, 255)
          border-bottom-color: rgb(255, 255, 255)
          border-bottom-left-radius: 50px
          border-bottom-right-radius: 50px
          border-end-end-radius: 50px
          border-end-start-radius: 50px
          border-inline-end-color: rgb(255, 255, 255)
          border-inline-start-color: rgb(255, 255, 255)
          border-left-color: rgb(255, 255, 255)
          border-right-color: rgb(255, 255, 255)
          border-start-end-radius: 50px
          border-start-start-radius: 50px
          border-top-color: rgb(255, 255, 255)
          border-top-left-radius: 50px
          border-top-right-radius: 50px
          box-sizing: border-box
          color: rgb(255, 255, 255)
          column-rule-color: rgb(255, 255, 255)
          display: block
          font-family: "Public Sans"
          font-size: 21px
          font-weight: 500
          height: 47.3px
          inline-size: 147.863px
          line-height: 27.3px
          padding-block-end: 10px
          padding-block-start: 10px
          padding-bottom: 10px
          padding-inline-end: 23px
          padding-inline-start: 23px
          padding-left: 23px
          padding-right: 23px
          padding-top: 10px
          row-rule-color: rgb(255, 255, 255)
          text-decoration-color: rgb(255, 255, 255)
          text-emphasis-color: rgb(255, 255, 255)
          transform-origin: 73.9313px 23.65px
          width: 147.863px
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
    <div>
      block-size: 861.2px
      border-block-end-color: rgb(51, 51, 51)
      border-block-start-color: rgb(51, 51, 51)
      border-bottom-color: rgb(51, 51, 51)
      border-inline-end-color: rgb(51, 51, 51)
      border-inline-start-color: rgb(51, 51, 51)
      border-left-color: rgb(51, 51, 51)
      border-right-color: rgb(51, 51, 51)
      border-top-color: rgb(51, 51, 51)
      box-sizing: border-box
      color: rgb(51, 51, 51)
      column-rule-color: rgb(51, 51, 51)
      font-family: neue-haas-grotesk-display
      height: 861.2px
      inline-size: 1362.62px
      line-height: 30.08px
      row-rule-color: rgb(51, 51, 51)
      text-decoration-color: rgb(51, 51, 51)
      text-emphasis-color: rgb(51, 51, 51)
      transform-origin: 681.312px 430.6px
      width: 1362.62px
      -webkit-locale: "en"
      -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
      <div>
        block-size: 861.2px
        border-block-end-color: rgb(51, 51, 51)
        border-block-start-color: rgb(51, 51, 51)
        border-bottom-color: rgb(51, 51, 51)
        border-inline-end-color: rgb(51, 51, 51)
        border-inline-start-color: rgb(51, 51, 51)
        border-left-color: rgb(51, 51, 51)
        border-right-color: rgb(51, 51, 51)
        border-top-color: rgb(51, 51, 51)
        box-sizing: border-box
        clear: both
        color: rgb(51, 51, 51)
        column-rule-color: rgb(51, 51, 51)
        font-family: neue-haas-grotesk-display
        height: 861.2px
        inline-size: 1362.62px
        line-height: 30.08px
        margin-block-start: 50px
        margin-top: 50px
        row-rule-color: rgb(51, 51, 51)
        text-align: left
        text-decoration-color: rgb(51, 51, 51)
        text-emphasis-color: rgb(51, 51, 51)
        transform-origin: 681.312px 430.6px
        width: 1362.62px
        -webkit-locale: "en"
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
        <div>
          block-size: 861.2px
          border-block-end-color: rgb(51, 51, 51)
          border-block-start-color: rgb(51, 51, 51)
          border-bottom-color: rgb(51, 51, 51)
          border-inline-end-color: rgb(51, 51, 51)
          border-inline-start-color: rgb(51, 51, 51)
          border-left-color: rgb(51, 51, 51)
          border-right-color: rgb(51, 51, 51)
          border-top-color: rgb(51, 51, 51)
          bottom: 0px
          box-sizing: border-box
          color: rgb(51, 51, 51)
          column-rule-color: rgb(51, 51, 51)
          display: flex
          font-family: neue-haas-grotesk-display
          height: 861.2px
          inline-size: 1362.62px
          inset-block-end: 0px
          inset-block-start: 0px
          inset-inline-end: 0px
          inset-inline-start: 0px
          left: 0px
          line-height: 30.08px
          position: relative
          right: 0px
          row-rule-color: rgb(51, 51, 51)
          text-align: left
          text-decoration-color: rgb(51, 51, 51)
          text-emphasis-color: rgb(51, 51, 51)
          top: 0px
          transform-origin: 681.312px 430.6px
          width: 1362.62px
          z-index: 0
          -webkit-locale: "en"
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          <div>
            block-size: 861.2px
            border-block-end-color: rgb(51, 51, 51)
            border-block-start-color: rgb(51, 51, 51)
            border-bottom-color: rgb(51, 51, 51)
            border-inline-end-color: rgb(51, 51, 51)
            border-inline-start-color: rgb(51, 51, 51)
            border-left-color: rgb(51, 51, 51)
            border-right-color: rgb(51, 51, 51)
            border-top-color: rgb(51, 51, 51)
            box-sizing: border-box
            color: rgb(51, 51, 51)
            column-rule-color: rgb(51, 51, 51)
            font-family: neue-haas-grotesk-display
            height: 861.2px
            inline-size: 664.95px
            line-height: 30.08px
            min-block-size: auto
            min-height: auto
            min-inline-size: auto
            min-width: auto
            row-rule-color: rgb(51, 51, 51)
            text-align: left
            text-decoration-color: rgb(51, 51, 51)
            text-emphasis-color: rgb(51, 51, 51)
            transform-origin: 332.475px 430.6px
            width: 664.95px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <div> [children truncated]
              block-size: 643.6px
              border-block-end-color: rgb(51, 51, 51)
              border-block-start-color: rgb(51, 51, 51)
              border-bottom-color: rgb(51, 51, 51)
              border-inline-end-color: rgb(51, 51, 51)
              border-inline-start-color: rgb(51, 51, 51)
              border-left-color: rgb(51, 51, 51)
              border-right-color: rgb(51, 51, 51)
              border-top-color: rgb(51, 51, 51)
              box-sizing: border-box
              color: rgb(51, 51, 51)
              column-rule-color: rgb(51, 51, 51)
              font-family: neue-haas-grotesk-display
              height: 643.6px
              inline-size: 664.95px
              line-height: 30.08px
              row-rule-color: rgb(51, 51, 51)
              text-align: left
              text-decoration-color: rgb(51, 51, 51)
              text-emphasis-color: rgb(51, 51, 51)
              transform-origin: 332.475px 321.8px
              width: 664.95px
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <div> [children truncated]
              block-size: 128px
              border-block-end-color: rgb(51, 51, 51)
              border-block-start-color: rgb(51, 51, 51)
              border-bottom-color: rgb(51, 51, 51)
              border-inline-end-color: rgb(51, 51, 51)
              border-inline-start-color: rgb(51, 51, 51)
              border-left-color: rgb(51, 51, 51)
              border-right-color: rgb(51, 51, 51)
              border-top-color: rgb(51, 51, 51)
              box-sizing: border-box
              color: rgb(51, 51, 51)
              column-rule-color: rgb(51, 51, 51)
              font-family: neue-haas-grotesk-display
              height: 128px
              inline-size: 664.95px
              line-height: 30.08px
              row-rule-color: rgb(51, 51, 51)
              text-align: left
              text-decoration-color: rgb(51, 51, 51)
              text-emphasis-color: rgb(51, 51, 51)
              transform-origin: 332.475px 64px
              width: 664.95px
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          <div>
            block-size: 861.2px
            border-block-end-color: rgb(51, 51, 51)
            border-block-start-color: rgb(51, 51, 51)
            border-bottom-color: rgb(51, 51, 51)
            border-inline-end-color: rgb(51, 51, 51)
            border-inline-start-color: rgb(51, 51, 51)
            border-left-color: rgb(51, 51, 51)
            border-right-color: rgb(51, 51, 51)
            border-top-color: rgb(51, 51, 51)
            box-sizing: border-box
            color: rgb(51, 51, 51)
            column-rule-color: rgb(51, 51, 51)
            font-family: neue-haas-grotesk-display
            height: 861.2px
            inline-size: 317.487px
            line-height: 30.08px
            margin-inline-end: 31.3375px
            margin-inline-start: 31.3375px
            margin-left: 31.3375px
            margin-right: 31.3375px
            min-block-size: auto
            min-height: auto
            min-inline-size: auto
            min-width: auto
            row-rule-color: rgb(51, 51, 51)
            text-align: left
            text-decoration-color: rgb(51, 51, 51)
            text-emphasis-color: rgb(51, 51, 51)
            transform-origin: 158.744px 430.6px
            width: 317.487px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <div> [children truncated]
              block-size: 672.4px
              border-block-end-color: rgb(51, 51, 51)
              border-block-start-color: rgb(51, 51, 51)
              border-bottom-color: rgb(51, 51, 51)
              border-inline-end-color: rgb(51, 51, 51)
              border-inline-start-color: rgb(51, 51, 51)
              border-left-color: rgb(51, 51, 51)
              border-right-color: rgb(51, 51, 51)
              border-top-color: rgb(51, 51, 51)
              box-sizing: border-box
              color: rgb(51, 51, 51)
              column-rule-color: rgb(51, 51, 51)
              font-family: neue-haas-grotesk-display
              height: 672.4px
              inline-size: 317.487px
              line-height: 30.08px
              row-rule-color: rgb(51, 51, 51)
              text-align: left
              text-decoration-color: rgb(51, 51, 51)
              text-emphasis-color: rgb(51, 51, 51)
              transform-origin: 158.744px 336.2px
              width: 317.487px
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <div> [children truncated]
              block-size: 128px
              border-block-end-color: rgb(51, 51, 51)
              border-block-start-color: rgb(51, 51, 51)
              border-bottom-color: rgb(51, 51, 51)
              border-inline-end-color: rgb(51, 51, 51)
              border-inline-start-color: rgb(51, 51, 51)
              border-left-color: rgb(51, 51, 51)
              border-right-color: rgb(51, 51, 51)
              border-top-color: rgb(51, 51, 51)
              box-sizing: border-box
              color: rgb(51, 51, 51)
              column-rule-color: rgb(51, 51, 51)
              font-family: neue-haas-grotesk-display
              height: 128px
              inline-size: 317.487px
              line-height: 30.08px
              row-rule-color: rgb(51, 51, 51)
              text-align: left
              text-decoration-color: rgb(51, 51, 51)
              text-emphasis-color: rgb(51, 51, 51)
              transform-origin: 158.744px 64px
              width: 317.487px
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
          <div>
            block-size: 861.2px
            border-block-end-color: rgb(51, 51, 51)
            border-block-start-color: rgb(51, 51, 51)
            border-bottom-color: rgb(51, 51, 51)
            border-inline-end-color: rgb(51, 51, 51)
            border-inline-start-color: rgb(51, 51, 51)
            border-left-color: rgb(51, 51, 51)
            border-right-color: rgb(51, 51, 51)
            border-top-color: rgb(51, 51, 51)
            box-sizing: border-box
            color: rgb(51, 51, 51)
            column-rule-color: rgb(51, 51, 51)
            font-family: neue-haas-grotesk-display
            height: 861.2px
            inline-size: 317.487px
            line-height: 30.08px
            min-block-size: auto
            min-height: auto
            min-inline-size: auto
            min-width: auto
            row-rule-color: rgb(51, 51, 51)
            text-align: left
            text-decoration-color: rgb(51, 51, 51)
            text-emphasis-color: rgb(51, 51, 51)
            transform-origin: 158.744px 430.6px
            width: 317.487px
            -webkit-locale: "en"
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <div> [children truncated]
              block-size: 701.2px
              border-block-end-color: rgb(51, 51, 51)
              border-block-start-color: rgb(51, 51, 51)
              border-bottom-color: rgb(51, 51, 51)
              border-inline-end-color: rgb(51, 51, 51)
              border-inline-start-color: rgb(51, 51, 51)
              border-left-color: rgb(51, 51, 51)
              border-right-color: rgb(51, 51, 51)
              border-top-color: rgb(51, 51, 51)
              box-sizing: border-box
              color: rgb(51, 51, 51)
              column-rule-color: rgb(51, 51, 51)
              font-family: neue-haas-grotesk-display
              height: 701.2px
              inline-size: 317.487px
              line-height: 30.08px
              row-rule-color: rgb(51, 51, 51)
              text-align: left
              text-decoration-color: rgb(51, 51, 51)
              text-emphasis-color: rgb(51, 51, 51)
              transform-origin: 158.744px 350.6px
              width: 317.487px
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
            <div> [children truncated]
              block-size: 160px
              border-block-end-color: rgb(51, 51, 51)
              border-block-start-color: rgb(51, 51, 51)
              border-bottom-color: rgb(51, 51, 51)
              border-inline-end-color: rgb(51, 51, 51)
              border-inline-start-color: rgb(51, 51, 51)
              border-left-color: rgb(51, 51, 51)
              border-right-color: rgb(51, 51, 51)
              border-top-color: rgb(51, 51, 51)
              box-sizing: border-box
              color: rgb(51, 51, 51)
              column-rule-color: rgb(51, 51, 51)
              font-family: neue-haas-grotesk-display
              height: 160px
              inline-size: 317.487px
              line-height: 30.08px
              row-rule-color: rgb(51, 51, 51)
              text-align: left
              text-decoration-color: rgb(51, 51, 51)
              text-emphasis-color: rgb(51, 51, 51)
              transform-origin: 158.744px 80px
              width: 317.487px
              -webkit-locale: "en"
              -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
  <div>
    border-block-end-color: rgb(51, 51, 51)
    border-block-start-color: rgb(51, 51, 51)
    border-bottom-color: rgb(51, 51, 51)
    border-inline-end-color: rgb(51, 51, 51)
    border-inline-start-color: rgb(51, 51, 51)
    border-left-color: rgb(51, 51, 51)
    border-right-color: rgb(51, 51, 51)
    border-top-color: rgb(51, 51, 51)
    box-sizing: border-box
    color: rgb(51, 51, 51)
    column-rule-color: rgb(51, 51, 51)
    font-family: neue-haas-grotesk-display
    inline-size: 1362.62px
    line-height: 30.08px
    margin-inline-end: 79.0875px
    margin-inline-start: 79.0875px
    margin-left: 79.0875px
    margin-right: 79.0875px
    max-inline-size: 89.6%
    max-width: 89.6%
    row-rule-color: rgb(51, 51, 51)
    text-decoration-color: rgb(51, 51, 51)
    text-emphasis-color: rgb(51, 51, 51)
    transform-origin: 681.312px 0px
    width: 1362.62px
    -webkit-locale: "en"
    -webkit-tap-highlight-color: rgba(0, 0, 0, 0)
    ::before {
      content: " "
      display: table
      position: static
      width: 0px
      height: 0px
      background: rgba(0, 0, 0, 0) none repeat scroll 0% 0% / auto padding-box border-box
      background-color: rgba(0, 0, 0, 0)
      border: 0px none rgb(51, 51, 51)
      border-radius: 0px
      color: rgb(51, 51, 51)
      font-size: 16px
      opacity: 1
    }
    ::after {
      content: " "
      display: table
      position: static
      width: 0px
      height: 0px
      background: rgba(0, 0, 0, 0) none repeat scroll 0% 0% / auto padding-box border-box
      background-color: rgba(0, 0, 0, 0)
      border: 0px none rgb(51, 51, 51)
      border-radius: 0px
      color: rgb(51, 51, 51)
      font-size: 16px
      opacity: 1
    }

## Tailwind Draft

Use this as a starting point. The spec values above take priority when they conflict.

```tsx
export default function CopiedComponent() {
  return (
    <div className="bottom-0 text-[#333333] h-[1136.4px] left-0 mb-[114.05px] mt-[-83.6375px] pt-[155.904px] relative right-0 top-0 w-[1520.8px]">
      <div className="text-[#333333] h-[980.5px] ml-[79.0875px] mr-[79.0875px] max-w-[89.6%] w-[1362.62px]">
        <div className="text-[#333333] w-[1362.62px]">
          <div className="text-[#ffffff] text-[36.7104px] h-[69.0125px] w-[249.413px]">
            Keep
            <b className="text-[#ffffff] text-[36.7104px]">
              up to date
            </b>
          </div>
          <div className="text-[#333333] h-[59.275px] overflow-x-hidden overflow-y-hidden w-[128.113px]">
            <a className="items-center bottom-0 text-[#ffffff] inline-block text-[17.664px] font-light h-[50px] left-0 tracking-[1px] overflow-x-hidden overflow-y-hidden pl-5 pr-[50px] relative right-0 top-0 w-[128.113px] z-[999]">
              See All
            </a>
          </div>
        </div>
        <ul className="bg-[#242424] text-[#333333] flex h-[69.3px] justify-around mb-0 ml-[521.963px] mr-[400.663px] mt-0 max-w-[440px] pb-[11px] pl-2.5 pr-2.5 pt-[11px] w-[440px]">
          <li className="text-[#333333] block h-[47.3px] min-w-[auto] w-[100.512px]">
            <a className="bg-[#b01c12] text-[#ffffff] block text-[21px] font-medium h-[47.3px] pb-2.5 pl-[23px] pr-[23px] pt-2.5 w-[100.512px]">
              News
            </a>
          </li>
          <li className="text-[#333333] block h-[47.3px] ml-[15px] mr-[15px] min-w-[auto] w-[112.012px]">
            <a className="bg-[#242424] text-[#ffffff] block text-[21px] font-medium h-[47.3px] pb-2.5 pl-[23px] pr-[23px] pt-2.5 w-[112.012px]">
              Events
            </a>
          </li>
          <li className="text-[#333333] block h-[47.3px] min-w-[auto] w-[147.863px]">
            <a className="bg-[#242424] text-[#ffffff] block text-[21px] font-medium h-[47.3px] pb-2.5 pl-[23px] pr-[23px] pt-2.5 w-[147.863px]">
              Invitations
            </a>
          </li>
        </ul>
        <div className="text-[#333333] h-[861.2px] w-[1362.62px]">
          <div className="text-[#333333] h-[861.2px] mt-[50px] text-left w-[1362.62px]">
            <div className="bottom-0 text-[#333333] flex h-[861.2px] left-0 relative right-0 text-left top-0 w-[1362.62px] z-[0]">
              <div className="text-[#333333] h-[861.2px] min-w-[auto] text-left w-[664.95px]">
                <div className="text-[#333333] h-[643.6px] text-left w-[664.95px]" />
                <div className="text-[#333333] h-32 text-left w-[664.95px]" />
              </div>
              <div className="text-[#333333] h-[861.2px] ml-[31.3375px] mr-[31.3375px] min-w-[auto] text-left w-[317.487px]">
                <div className="text-[#333333] h-[672.4px] text-left w-[317.487px]" />
                <div className="text-[#333333] h-32 text-left w-[317.487px]" />
              </div>
              <div className="text-[#333333] h-[861.2px] min-w-[auto] text-left w-[317.487px]">
                <div className="text-[#333333] h-[701.2px] text-left w-[317.487px]" />
                <div className="text-[#333333] h-40 text-left w-[317.487px]" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[#333333] ml-[79.0875px] mr-[79.0875px] max-w-[89.6%] w-[1362.62px]" />
    </div>
  )
}
```

> Note: Interaction states (hover, focus, active) are available with Copy UI Pro.

> Note: Responsive breakpoint overrides are available with Copy UI Pro.

> Note: Full design token palette is available with Copy UI Pro.