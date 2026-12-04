import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./Dialog-C0vXb_y1.js";import{n as r,t as i}from"./Button-QcyFKocj.js";import{n as a,t as o}from"./arrow-right-CIc1KLY0.js";import{n as s,t as c}from"./plus-yUX2AEO_.js";import{n as l,t as u}from"./x-D15tZFun.js";import{n as d,t as f}from"./Popover-mELGQg7u.js";import{n as p,t as m}from"./Text-BNDRCIeW.js";import{n as h}from"./iframe-B09vwbGM.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{a(),s(),l(),r(),t(),d(),p(),g=h(),_={component:i,title:`Components/Button`,tags:[`autodocs`],args:{variant:`primary`,children:`Button`,size:`large`,isPending:!1},argTypes:{children:{type:`string`},isDisabled:{options:[!0,!1],control:{type:`radio`}}}},v={args:{children:`Button`,className:`test-class`}},y={args:{variant:`secondary`}},b={args:{children:`Lägg till`,variant:`tertiary`,icon:c}},x={args:{variant:`primary`,isDisabled:!0,children:`Lägg till`}},S={args:{variant:`secondary`,isDisabled:!0}},C={args:{children:`Button`,fullwidth:!0}},w={args:{children:void 0,icon:u,variant:`icon`,"aria-label":`Stäng`}},T={args:{children:`Button`,variant:`danger`}},E={args:{isUnavailable:!0,children:`Flytta ärende`}},D=[`primary`,`secondary`,`tertiary`,`danger`],O={tags:[`!autodocs`],render:e=>(0,g.jsx)(`div`,{style:{display:`grid`,gap:`1rem`},children:[`large`,`medium`].map(t=>D.map(n=>(0,g.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:[{},{icon:c},{icon:o,iconPlacement:`right`}].map((r,a)=>(0,g.jsx)(i,{...e,...r,size:t,variant:n,isUnavailable:!0,children:`Knapp`},a))},`${t}-${n}`)).concat((0,g.jsx)(i,{...e,size:t,variant:`icon`,icon:u,"aria-label":`Stäng`,isUnavailable:!0,children:void 0},`${t}-icon`)))})},k={args:{isUnavailable:!0,children:`Flytta ärende`,"aria-describedby":`unavailable-reason`},parameters:{layout:`centered`},render:e=>(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)(n,{children:[(0,g.jsx)(i,{...e}),(0,g.jsx)(f,{placement:`bottom`,children:(0,g.jsx)(m,{children:`Ärendet kan inte flyttas förrän alla handlingar är registrerade. Registrera de handlingar som saknas och försök igen.`})})]}),(0,g.jsx)(`span`,{id:`unavailable-reason`,hidden:!0,children:`Ärendet kan inte flyttas förrän alla handlingar är registrerade`})]})},A={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{children:`Spara`}},j=[`Primary`,`Secondary`,`TertiaryWithIcon`,`PrimaryDisabled`,`SecondaryDisabled`,`PrimaryFullwidth`,`Icon`,`Danger`,`Unavailable`,`UnavailableVariants`,`UnavailableWithPopover`,`Preview`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Button',
    className: 'test-class'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary'
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Lägg till',
    variant: 'tertiary',
    icon: Plus
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    isDisabled: true,
    children: 'Lägg till'
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    isDisabled: true
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Button',
    fullwidth: true
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    children: undefined,
    icon: X,
    variant: 'icon',
    'aria-label': 'Stäng'
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Button',
    variant: 'danger'
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    isUnavailable: true,
    children: 'Flytta ärende'
  }
}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  render: args => <div style={{
    display: 'grid',
    gap: '1rem'
  }}>
      {(['large', 'medium'] as const).map(size => variants.map(variant => <div key={\`\${size}-\${variant}\`} style={{
      display: 'flex',
      gap: '1rem',
      alignItems: 'center'
    }}>
              {([{}, {
        icon: Plus
      }, {
        icon: ArrowRight,
        iconPlacement: 'right'
      }] satisfies Partial<ButtonProps>[]).map((iconProps, index) => <Button key={index} {...args} {...iconProps} size={size} variant={variant} isUnavailable>
                  Knapp
                </Button>)}
            </div>).concat(<Button key={\`\${size}-icon\`} {...args} size={size} variant='icon' icon={X} aria-label='Stäng' isUnavailable>
              {undefined}
            </Button>))}
    </div>
}`,...O.parameters?.docs?.source},description:{story:`Every variant in both sizes, with and without an icon, for the visual
tests. The hovered look is only reachable with a pointer`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    isUnavailable: true,
    children: 'Flytta ärende',
    'aria-describedby': 'unavailable-reason'
  },
  parameters: {
    layout: 'centered'
  },
  render: args => <>
      <DialogTrigger>
        <Button {...args} />
        <Popover placement='bottom'>
          <Text>
            Ärendet kan inte flyttas förrän alla handlingar är registrerade.
            Registrera de handlingar som saknas och försök igen.
          </Text>
        </Popover>
      </DialogTrigger>
      <span id='unavailable-reason' hidden>
        Ärendet kan inte flyttas förrän alla handlingar är registrerade
      </span>
    </>
}`,...k.parameters?.docs?.source},description:{story:`The app explains why the action is blocked, here in a Popover. The
button stays focusable and pressable, and \`aria-describedby\` lets screen
readers hear the reason on focus`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    children: 'Spara'
  }
}`,...A.parameters?.docs?.source},description:{story:`Shown on the components index in the docs, hidden from Storybook`,...A.parameters?.docs?.description}}}})))()}M();export{T as Danger,w as Icon,A as Preview,v as Primary,x as PrimaryDisabled,C as PrimaryFullwidth,y as Secondary,S as SecondaryDisabled,b as TertiaryWithIcon,E as Unavailable,O as UnavailableVariants,k as UnavailableWithPopover,j as __namedExportsOrder,_ as default};