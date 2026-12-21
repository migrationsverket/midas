import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{n as t}from"./iframe-B_LCzC5M.js";import{a as n,t as r}from"./Dialog-BPVyfJSL.js";import{n as i,t as a}from"./Button-D0PmWuvK.js";import{n as o,t as s}from"./save-BcuBsM7L.js";import{n as c,t as l}from"./Heading-Gje3Ntew.js";import{n as u,t as d}from"./Popover-BHX4h4l7.js";import{n as f,t as p}from"./Text-B1FGL_QS.js";var m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{o(),u(),n(),c(),f(),i(),m=t(),h={component:d,subcomponents:{DialogTrigger:r},title:`Components/Popover`,tags:[`autodocs`],parameters:{layout:`centered`}},g=e=>({...e,decorators:[e=>m.jsx(`div`,{style:{padding:`8rem 0`,display:`flex`,justifyContent:`center`},children:m.jsx(e,{})})],render:e=>m.jsxs(r,{defaultOpen:!0,children:[m.jsx(a,{variant:`icon`,"aria-label":`Spara`,children:m.jsx(s,{})}),m.jsx(d,{...e})]})}),_={args:{children:m.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`},children:[m.jsx(l,{style:{marginBottom:`0.5rem`},children:`Info`}),m.jsx(p,{children:`Genom att spara detta går det ej att ta bort`})]})},render:e=>m.jsxs(r,{children:[m.jsx(a,{variant:`icon`,"aria-label":`Spara`,children:m.jsx(s,{})}),m.jsx(d,{...e})]})},v={args:{placement:`top`,children:`Spara`},render:e=>m.jsxs(r,{children:[m.jsx(a,{variant:`icon`,"aria-label":`Spara`,"data-testid":`popover-placement-trigger`,children:m.jsx(s,{})}),m.jsx(d,{"data-testid":`popover-placement`,...e})]})},y={...g(_),tags:[`!dev`,`!autodocs`]},b={...g(v),tags:[`!dev`,`!autodocs`]},x={args:{isNonModal:!0,placement:`top`,children:m.jsx(p,{children:`Det går inte att ångra.`})},tags:[`!dev`,`!autodocs`,`!snapshot`],parameters:{indexPreview:{fit:!1}},render:e=>m.jsx(`div`,{style:{display:`flex`,justifyContent:`center`,paddingTop:`3.5rem`,width:`18rem`},children:m.jsxs(r,{defaultOpen:!0,children:[m.jsx(a,{variant:`icon`,"aria-label":`Spara`,children:m.jsx(s,{})}),m.jsx(d,{...e})]})})},S=[`Primary`,`Placement`,`PrimaryOpen`,`PlacementOpen`,`Preview`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    children: <div style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <Heading style={{
        marginBottom: '0.5rem'
      }}>Info</Heading>
        <Text>Genom att spara detta går det ej att ta bort</Text>
      </div>
  },
  render: args => <DialogTrigger>
      <Button variant='icon' aria-label='Spara'>
        <Save />
      </Button>
      <Popover {...args} />
    </DialogTrigger>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    placement: 'top',
    children: 'Spara'
  },
  render: args => <DialogTrigger>
      <Button variant='icon' aria-label='Spara' data-testid='popover-placement-trigger'>
        <Save />
      </Button>
      <Popover data-testid='popover-placement' {...args} />
    </DialogTrigger>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...open(Primary),
  tags: ['!dev', '!autodocs']
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...open(Placement),
  tags: ['!dev', '!autodocs']
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    isNonModal: true,
    placement: 'top',
    children: <Text>Det går inte att ångra.</Text>
  },
  tags: ['!dev', '!autodocs', '!snapshot'],
  // React Aria positions the popover from unscaled coordinates
  parameters: {
    indexPreview: {
      fit: false
    }
  },
  render: args =>
  // Overlays portal into the preview, so it needs room for the popover
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    paddingTop: '3.5rem',
    width: '18rem'
  }}>
      <DialogTrigger defaultOpen>
        <Button variant='icon' aria-label='Spara'>
          <Save />
        </Button>
        <Popover {...args} />
      </DialogTrigger>
    </div>
}`,...x.parameters?.docs?.source},description:{story:`Shown on the components index in the docs, hidden from Storybook`,...x.parameters?.docs?.description}}}})))()}C();export{v as Placement,b as PlacementOpen,x as Preview,_ as Primary,y as PrimaryOpen,S as __namedExportsOrder,h as default};