import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{$ as t,et as n}from"./useLoadMoreSentinel-B6wRZ56q.js";import{n as r,t as i}from"./Text-B6fEyZhU.js";import{i as a,n as o,r as s,t as c}from"./ListBoxItem-CJ1UL3sy.js";import{i as l,n as u,r as d,t as f}from"./ListBoxHeader-Bu2ngYxg.js";import{d as p,f as m,n as h,o as g}from"./iframe-BYbnHrRF.js";import{n as _,t as v}from"./childrenSource-Hmbgjm9e.js";var y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{g(),a(),o(),l(),u(),n(),_(),r(),y=h(),b={component:s,subcomponents:{ListBoxItem:c},tags:[`autodocs`],title:`Internal/ListBox`,parameters:{layout:`fullscreen`,...v(`ListBox`,`{item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}`)},args:{"aria-label":`fruit`,children:e=>(0,y.jsx)(c,{id:e.id,children:e.name}),items:m}},x={args:{selectionMode:`single`}},S={parameters:v(`ListBox`,`{section => (
  <ListBoxSection id={section.name}>
    <ListBoxHeader>
      {section.name + ' and a long string for testing purposes'}
    </ListBoxHeader>
    <Collection items={section.children}>
      {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
    </Collection>
  </ListBoxSection>
)}`),args:{items:p,children:e=>(0,y.jsxs)(d,{id:e.name,children:[(0,y.jsx)(f,{children:e.name+` and a long string for testing purposes`}),(0,y.jsx)(t,{items:e.children,children:e=>(0,y.jsx)(c,{id:e.id,children:e.name})})]})}},C={args:{items:void 0,selectionMode:`single`,defaultSelectedKeys:[`apple`],children:(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)(c,{id:`apple`,children:[(0,y.jsx)(i,{slot:`label`,children:`Äpple`}),(0,y.jsx)(i,{slot:`description`,children:`Sött och krispigt`})]}),(0,y.jsxs)(c,{id:`lemon`,children:[(0,y.jsx)(i,{slot:`label`,children:`Citron`}),(0,y.jsx)(i,{slot:`description`,children:`Surt och saftigt`})]}),(0,y.jsxs)(c,{id:`durian`,isDisabled:!0,children:[(0,y.jsx)(i,{slot:`label`,children:`Durian`}),(0,y.jsx)(i,{slot:`description`,children:`Slut i lager`})]})]})}},w={args:{...C.args,selectionMode:`multiple`,defaultSelectedKeys:[`apple`,`lemon`]}},T={tags:[`!autodocs`,`!snapshot`],args:{virtualized:!1},render:e=>(0,y.jsx)(s,{...e,items:void 0,children:(0,y.jsxs)(d,{children:[(0,y.jsx)(f,{children:`Sektion 1`}),(0,y.jsx)(c,{id:`item-1`,children:`Item 1`}),(0,y.jsx)(c,{id:`item-2`,children:`Item 2`})]})})},E=[`SelectionModeSingle`,`Sectioned`,`TextSlots`,`TextSlotsMultiple`,`NotVirtualized`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'single'
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: childrenSource('ListBox', \`{section => (
  <ListBoxSection id={section.name}>
    <ListBoxHeader>
      {section.name + ' and a long string for testing purposes'}
    </ListBoxHeader>
    <Collection items={section.children}>
      {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
    </Collection>
  </ListBoxSection>
)}\`),
  args: {
    items: optionsWithSections,
    children: section => <ListBoxSection id={section.name}>
        <ListBoxHeader>
          {section.name + ' and a long string for testing purposes'}
        </ListBoxHeader>
        <Collection items={section.children}>
          {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
        </Collection>
      </ListBoxSection>
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    items: undefined,
    selectionMode: 'single',
    defaultSelectedKeys: ['apple'],
    children: <>
        <ListBoxItem id='apple'>
          <Text slot='label'>Äpple</Text>
          <Text slot='description'>Sött och krispigt</Text>
        </ListBoxItem>
        <ListBoxItem id='lemon'>
          <Text slot='label'>Citron</Text>
          <Text slot='description'>Surt och saftigt</Text>
        </ListBoxItem>
        <ListBoxItem id='durian' isDisabled>
          <Text slot='label'>Durian</Text>
          <Text slot='description'>Slut i lager</Text>
        </ListBoxItem>
      </>
  }
}`,...C.parameters?.docs?.source},description:{story:"Use `<Text slot='label'>` and `<Text slot='description'>` to add a\ndescription to an option. The label is used as the option's `textValue`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...TextSlots.args,
    selectionMode: 'multiple',
    defaultSelectedKeys: ['apple', 'lemon']
  }
}`,...w.parameters?.docs?.source},description:{story:`The checkboxes stay aligned with a label and description`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', '!snapshot'],
  args: {
    virtualized: false
  },
  render: args => <ListBox<Fruit> {...args} items={undefined}>
      <ListBoxSection>
        <ListBoxHeader>Sektion 1</ListBoxHeader>
        <ListBoxItem id='item-1'>Item 1</ListBoxItem>
        <ListBoxItem id='item-2'>Item 2</ListBoxItem>
      </ListBoxSection>
    </ListBox>
}`,...T.parameters?.docs?.source}}}})))()}D();export{T as NotVirtualized,S as Sectioned,x as SelectionModeSingle,C as TextSlots,w as TextSlotsMultiple,E as __namedExportsOrder,b as default};