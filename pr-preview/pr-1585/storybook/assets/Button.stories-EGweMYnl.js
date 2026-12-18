import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{ln as t,n}from"./iframe-C5MUq2Xr.js";import{n as r,t as i}from"./Checkbox-BsHxoJkW.js";import{a,t as o}from"./Dialog-DsuMvIrZ.js";import{n as s,t as c}from"./Button-CX8e2wYr.js";import{n as l,t as u}from"./arrow-right-C_Ck_VZ4.js";import{n as d,t as f}from"./plus-ZSMNKRlq.js";import{n as p,t as m}from"./x-DP-qpDi-.js";import{n as h,t as g}from"./Popover-x3TnmZdc.js";import{n as _,t as v}from"./Text-Cm4Gk2gA.js";var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{l(),d(),p(),y=t(),s(),r(),a(),h(),_(),b=n(),x={component:c,title:`Components/Button`,tags:[`autodocs`],args:{variant:`primary`,children:`Button`,size:`large`,isPending:!1},argTypes:{children:{type:`string`},isDisabled:{options:[!0,!1],control:{type:`radio`}}}},S={args:{children:`Button`,className:`test-class`}},C={args:{variant:`secondary`}},w={args:{children:`Lägg till`,variant:`tertiary`,icon:f}},T={args:{variant:`primary`,isDisabled:!0,children:`Lägg till`}},E={args:{variant:`secondary`,isDisabled:!0}},D={args:{children:`Button`,fullwidth:!0}},O={args:{children:void 0,icon:m,variant:`icon`,"aria-label":`Stäng`}},k={args:{children:`Button`,variant:`danger`}},A={args:{isUnavailable:!0,children:`Flytta ärende`}},j=[`primary`,`secondary`,`tertiary`,`danger`],M={tags:[`!autodocs`],render:e=>b.jsx(`div`,{style:{display:`grid`,gap:`1rem`},children:[`large`,`medium`].map(t=>j.map(n=>b.jsx(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:[{},{icon:f},{icon:u,iconPlacement:`right`}].map((r,i)=>b.jsx(c,{...e,...r,size:t,variant:n,isUnavailable:!0,children:`Knapp`},i))},`${t}-${n}`)).concat(b.jsx(c,{...e,size:t,variant:`icon`,icon:m,"aria-label":`Stäng`,isUnavailable:!0,children:void 0},`${t}-icon`)))})},N={args:{isUnavailable:!0,children:`Flytta ärende`,"aria-describedby":`unavailable-reason`},parameters:{layout:`centered`},render:e=>b.jsxs(b.Fragment,{children:[b.jsxs(o,{children:[b.jsx(c,{...e}),b.jsx(g,{placement:`bottom`,children:b.jsx(v,{children:`Ärendet kan inte flyttas förrän alla handlingar är registrerade. Registrera de handlingar som saknas och försök igen.`})})]}),b.jsx(`span`,{id:`unavailable-reason`,hidden:!0,children:`Ärendet kan inte flyttas förrän alla handlingar är registrerade`})]})},P={tags:[`!snapshot`],args:{children:`Flytta ärende`},parameters:{layout:`centered`},render:function(e){let[t,n]=y.useState(!1),[r,a]=y.useState(!1),[o,s]=y.useState(!1),l=y.useRef(null);return b.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`start`,gap:`1rem`},children:[b.jsx(i,{isSelected:t,onChange:n,children:`Alla handlingar är registrerade`}),b.jsx(c,{...e,id:`move-case`,ref:l,isUnavailable:!t,"aria-describedby":t?void 0:`not-ready-reason`,onPress:()=>t?s(!0):a(!0)}),b.jsx(`span`,{id:`not-ready-reason`,hidden:!0,children:`Ärendet kan inte flyttas förrän alla handlingar är registrerade`}),b.jsx(g,{triggerRef:l,"aria-labelledby":`move-case`,isOpen:r,onOpenChange:a,placement:`bottom`,children:b.jsx(v,{children:`Ärendet kan inte flyttas förrän alla handlingar är registrerade. Registrera de handlingar som saknas och försök igen.`})}),b.jsx(v,{role:`status`,children:o?`Ärendet är flyttat`:``})]})}},F={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{children:`Spara`}},I=[`Primary`,`Secondary`,`TertiaryWithIcon`,`PrimaryDisabled`,`SecondaryDisabled`,`PrimaryFullwidth`,`Icon`,`Danger`,`Unavailable`,`UnavailableVariants`,`UnavailableWithPopover`,`UnavailableUntilReady`,`Preview`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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