import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{n as t,t as n}from"./SearchField-CazaYvh8.js";var r,i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{t(),r={component:n,title:`Components/SearchField`,tags:[`autodocs`],parameters:{layout:`centered`},args:{errorPosition:`top`,className:`test-class`,size:`large`}},i={args:{placeholder:`Sök efter en person`}},a={args:{placeholder:`Sök efter "secret"`,validate:e=>e!==`secret`||`Sök inte efter hemligheter`}},o={args:{placeholder:`Sök efter dokument`,isInvalid:!0,errorMessage:`Något gick fel, var god försök igen`}},s={args:{placeholder:`Sök efter dokument`,isDisabled:!0}},c={args:{...i.args,label:`Sök person`,popover:{children:`An assistive text that helps the user understand the field better.`,"aria-label":`Mer information`}}},l={args:{...i.args,label:`Sök person`,description:`Ange namn, personnummer eller ärendenummer`}},u={...i,tags:[`!dev`,`!autodocs`,`!snapshot`],parameters:{indexPreview:{width:`480px`}}},d=[`Primary`,`CustomValidation`,`Invalid`,`Disabled`,`WithHelpPopover`,`WithLabelAndDescription`,`Preview`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Sök efter en person'
  }
}`,...i.parameters?.docs?.source},description:{story:"Enter calls `onSubmit`. For a visible submit button, compose your own\n`Button` next to the field.",...i.parameters?.docs?.description}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Sök efter "secret"',
    validate: (value: string) => value === 'secret' ? 'Sök inte efter hemligheter' : true
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Sök efter dokument',
    isInvalid: true,
    errorMessage: 'Något gick fel, var god försök igen'
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Sök efter dokument',
    isDisabled: true
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    label: 'Sök person',
    popover: {
      children: 'An assistive text that helps the user understand the field better.',
      'aria-label': 'Mer information'
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    label: 'Sök person',
    description: 'Ange namn, personnummer eller ärendenummer'
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  ...Primary,
  tags: ['!dev', '!autodocs', '!snapshot'],
  // Rendered wider so it looks like a field in a form, not squeezed into the card
  parameters: {
    indexPreview: {
      width: '480px'
    }
  }
}`,...u.parameters?.docs?.source},description:{story:`Shown on the components index in the docs, hidden from Storybook`,...u.parameters?.docs?.description}}}})))()}f();export{a as CustomValidation,s as Disabled,o as Invalid,u as Preview,i as Primary,c as WithHelpPopover,l as WithLabelAndDescription,d as __namedExportsOrder,r as default};