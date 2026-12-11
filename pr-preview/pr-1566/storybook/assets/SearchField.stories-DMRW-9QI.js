import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{n as t,t as n}from"./SearchField-B8zFihRU.js";import{n as r}from"./iframe-Dy1j2g3F.js";var i,a,o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{t(),i=r(),a={component:n,title:`Components/SearchField`,tags:[`autodocs`],parameters:{layout:`centered`},args:{errorPosition:`top`,className:`test-class`,size:`large`}},o={args:{placeholder:`Sök efter en person`}},s={args:{placeholder:`Sök efter "secret"`,validate:e=>e!==`secret`||`Sök inte efter hemligheter`}},c={args:{placeholder:`Sök efter dokument`,isInvalid:!0,errorMessage:`Något gick fel, var god försök igen`}},l={args:{placeholder:`Sök efter dokument`,isDisabled:!0}},u={args:{...o.args,label:`Sök person`,popover:{children:`An assistive text that helps the user understand the field better.`,"aria-label":`Mer information`}}},d={args:{...o.args,label:`Sök person`,description:`Ange namn, personnummer eller ärendenummer`}},f={...o,tags:[`!dev`,`!autodocs`,`!snapshot`],parameters:{indexPreview:{width:`480px`}}},p={args:{label:`Sök`},parameters:{layout:`padded`},decorators:[e=>(0,i.jsx)(`div`,{style:{display:`flex`},children:(0,i.jsx)(e,{})})]},m=[`Primary`,`CustomValidation`,`Invalid`,`Disabled`,`WithHelpPopover`,`WithLabelAndDescription`,`Preview`,`InFlexRow`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Sök efter en person'
  }
}`,...o.parameters?.docs?.source},description:{story:"Enter calls `onSubmit`. For a visible submit button, compose your own\n`Button` next to the field.",...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Sök efter "secret"',
    validate: (value: string) => value === 'secret' ? 'Sök inte efter hemligheter' : true
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Sök efter dokument',
    isInvalid: true,
    errorMessage: 'Något gick fel, var god försök igen'
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Sök efter dokument',
    isDisabled: true
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    label: 'Sök person',
    popover: {
      children: 'An assistive text that helps the user understand the field better.',
      'aria-label': 'Mer information'
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    label: 'Sök person',
    description: 'Ange namn, personnummer eller ärendenummer'
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  ...Primary,
  tags: ['!dev', '!autodocs', '!snapshot'],
  // Rendered wider so it looks like a field in a form, not squeezed into the card
  parameters: {
    indexPreview: {
      width: '480px'
    }
  }
}`,...f.parameters?.docs?.source},description:{story:`Shown on the components index in the docs, hidden from Storybook`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Sök'
  },
  // Centered would shrink the row itself to its content
  parameters: {
    layout: 'padded'
  },
  decorators: [Story => <div style={{
    display: 'flex'
  }}>
        <Story />
      </div>]
}`,...p.parameters?.docs?.source},description:{story:`Fills the width in a container that sizes to its content, like a row of
filters, the same way as the other fields`,...p.parameters?.docs?.description}}}})))()}h();export{s as CustomValidation,l as Disabled,p as InFlexRow,c as Invalid,f as Preview,o as Primary,u as WithHelpPopover,d as WithLabelAndDescription,m as __namedExportsOrder,a as default};