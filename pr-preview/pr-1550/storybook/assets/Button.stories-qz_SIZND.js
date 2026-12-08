import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{n,t as r}from"./Checkbox-Z3GBw-j1.js";import{a as i,t as a}from"./Dialog-2ZCfx8zi.js";import{n as o,t as s}from"./Button-Ct8M7N-G.js";import{n as c,t as l}from"./arrow-right-CIc1KLY0.js";import{n as u,t as d}from"./plus-yUX2AEO_.js";import{n as f,t as p}from"./x-D15tZFun.js";import{n as m,t as h}from"./Popover-rh_uWwX5.js";import{n as g,t as _}from"./Text-aM1ursiw.js";import{n as v}from"./iframe-lKMQlHV4.js";var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{c(),u(),f(),y=t(),o(),n(),i(),m(),g(),b=v(),x={component:s,title:`Components/Button`,tags:[`autodocs`],args:{variant:`primary`,children:`Button`,size:`large`,isPending:!1},argTypes:{children:{type:`string`},isDisabled:{options:[!0,!1],control:{type:`radio`}}}},S={args:{children:`Button`,className:`test-class`}},C={args:{variant:`secondary`}},w={args:{children:`Lägg till`,variant:`tertiary`,icon:d}},T={args:{variant:`primary`,isDisabled:!0,children:`Lägg till`}},E={args:{variant:`secondary`,isDisabled:!0}},D={args:{children:`Button`,fullwidth:!0}},O={args:{children:void 0,icon:p,variant:`icon`,"aria-label":`Stäng`}},k={args:{children:`Button`,variant:`danger`}},A={args:{isUnavailable:!0,children:`Flytta ärende`}},j=[`primary`,`secondary`,`tertiary`,`danger`],M={tags:[`!autodocs`],render:e=>(0,b.jsx)(`div`,{style:{display:`grid`,gap:`1rem`},children:[`large`,`medium`].map(t=>j.map(n=>(0,b.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:[{},{icon:d},{icon:l,iconPlacement:`right`}].map((r,i)=>(0,b.jsx)(s,{...e,...r,size:t,variant:n,isUnavailable:!0,children:`Knapp`},i))},`${t}-${n}`)).concat((0,b.jsx)(s,{...e,size:t,variant:`icon`,icon:p,"aria-label":`Stäng`,isUnavailable:!0,children:void 0},`${t}-icon`)))})},N={args:{isUnavailable:!0,children:`Flytta ärende`,"aria-describedby":`unavailable-reason`},parameters:{layout:`centered`},render:e=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(a,{children:[(0,b.jsx)(s,{...e}),(0,b.jsx)(h,{placement:`bottom`,children:(0,b.jsx)(_,{children:`Ärendet kan inte flyttas förrän alla handlingar är registrerade. Registrera de handlingar som saknas och försök igen.`})})]}),(0,b.jsx)(`span`,{id:`unavailable-reason`,hidden:!0,children:`Ärendet kan inte flyttas förrän alla handlingar är registrerade`})]})},P={tags:[`!snapshot`],args:{children:`Flytta ärende`},parameters:{layout:`centered`},render:function(e){let[t,n]=(0,y.useState)(!1),[i,a]=(0,y.useState)(!1),[o,c]=(0,y.useState)(!1),l=(0,y.useRef)(null);return(0,b.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`start`,gap:`1rem`},children:[(0,b.jsx)(r,{isSelected:t,onChange:n,children:`Alla handlingar är registrerade`}),(0,b.jsx)(s,{...e,id:`move-case`,ref:l,isUnavailable:!t,"aria-describedby":t?void 0:`not-ready-reason`,onPress:()=>t?c(!0):a(!0)}),(0,b.jsx)(`span`,{id:`not-ready-reason`,hidden:!0,children:`Ärendet kan inte flyttas förrän alla handlingar är registrerade`}),(0,b.jsx)(h,{triggerRef:l,"aria-labelledby":`move-case`,isOpen:i,onOpenChange:a,placement:`bottom`,children:(0,b.jsx)(_,{children:`Ärendet kan inte flyttas förrän alla handlingar är registrerade. Registrera de handlingar som saknas och försök igen.`})}),(0,b.jsx)(_,{role:`status`,children:o?`Ärendet är flyttat`:``})]})}},F={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{children:`Spara`}},I=[`Primary`,`Secondary`,`TertiaryWithIcon`,`PrimaryDisabled`,`SecondaryDisabled`,`PrimaryFullwidth`,`Icon`,`Danger`,`Unavailable`,`UnavailableVariants`,`UnavailableWithPopover`,`UnavailableUntilReady`,`Preview`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Button',
    className: 'test-class'
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary'
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Lägg till',
    variant: 'tertiary',
    icon: Plus
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    isDisabled: true,
    children: 'Lägg till'
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    isDisabled: true
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Button',
    fullwidth: true
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    children: undefined,
    icon: X,
    variant: 'icon',
    'aria-label': 'Stäng'
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Button',
    variant: 'danger'
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    isUnavailable: true,
    children: 'Flytta ärende'
  }
}`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source},description:{story:`Every variant in both sizes, with and without an icon, for the visual
tests. The hovered look is only reachable with a pointer`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source},description:{story:`The app explains why the action is blocked, here in a Popover. The
button stays focusable and pressable, and \`aria-describedby\` lets screen
readers hear the reason on focus`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  tags: ['!snapshot'],
  args: {
    children: 'Flytta ärende'
  },
  parameters: {
    layout: 'centered'
  },
  render: function Render(args) {
    const [isReady, setIsReady] = useState(false);
    const [isExplanationOpen, setIsExplanationOpen] = useState(false);
    const [isMoved, setIsMoved] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'start',
      gap: '1rem'
    }}>
        <Checkbox isSelected={isReady} onChange={setIsReady}>
          Alla handlingar är registrerade
        </Checkbox>
        <Button {...args} id='move-case' ref={triggerRef} isUnavailable={!isReady} aria-describedby={isReady ? undefined : 'not-ready-reason'} onPress={() => isReady ? setIsMoved(true) : setIsExplanationOpen(true)} />
        <span id='not-ready-reason' hidden>
          Ärendet kan inte flyttas förrän alla handlingar är registrerade
        </span>
        <Popover triggerRef={triggerRef}
      // Outside a DialogTrigger the popover isn't named after its trigger
      aria-labelledby='move-case' isOpen={isExplanationOpen} onOpenChange={setIsExplanationOpen} placement='bottom'>
          <Text>
            Ärendet kan inte flyttas förrän alla handlingar är registrerade.
            Registrera de handlingar som saknas och försök igen.
          </Text>
        </Popover>
        <Text role='status'>{isMoved ? 'Ärendet är flyttat' : ''}</Text>
      </div>;
  }
}`,...P.parameters?.docs?.source},description:{story:`One button whose press depends on the state: while the action is blocked
it explains why, once it's available it performs the action. The popover is
controlled and anchored with \`triggerRef\`, so the button itself never
changes and keeps focus when the state changes`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    children: 'Spara'
  }
}`,...F.parameters?.docs?.source},description:{story:`Shown on the components index in the docs, hidden from Storybook`,...F.parameters?.docs?.description}}}})))()}L();export{k as Danger,O as Icon,F as Preview,S as Primary,T as PrimaryDisabled,D as PrimaryFullwidth,C as Secondary,E as SecondaryDisabled,w as TertiaryWithIcon,A as Unavailable,P as UnavailableUntilReady,M as UnavailableVariants,N as UnavailableWithPopover,I as __namedExportsOrder,x as default};