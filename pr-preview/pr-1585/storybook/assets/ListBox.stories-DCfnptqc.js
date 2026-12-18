import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{h as t,l as n,m as r,n as i}from"./iframe-C5MUq2Xr.js";import{$ as a,et as o}from"./useLoadMoreSentinel-CVFIvUBf.js";import{n as s,t as c}from"./Text-Cm4Gk2gA.js";import{i as l,n as u,r as d,t as f}from"./ListBoxItem-CqTtL6Nx.js";import{i as p,n as m,r as h,t as g}from"./ListBoxHeader-C_1KBzuh.js";import{n as _,t as v}from"./childrenSource-BlSRDGZ3.js";var y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),l(),u(),p(),m(),o(),_(),s(),y=i(),b={component:d,subcomponents:{ListBoxItem:f},tags:[`autodocs`],title:`Internal/ListBox`,parameters:{layout:`fullscreen`,...v(`ListBox`,`{item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}`)},args:{"aria-label":`fruit`,children:e=>y.jsx(f,{id:e.id,children:e.name}),items:t}},x={args:{selectionMode:`single`}},S={parameters:v(`ListBox`,`{section => (
  <ListBoxSection id={section.name}>
    <ListBoxHeader>
      {section.name + ' and a long string for testing purposes'}
    </ListBoxHeader>
    <Collection items={section.children}>
      {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
    </Collection>
  </ListBoxSection>
)}`),args:{items:r,children:e=>y.jsxs(h,{id:e.name,children:[y.jsx(g,{children:e.name+` and a long string for testing purposes`}),y.jsx(a,{items:e.children,children:e=>y.jsx(f,{id:e.id,children:e.name})})]})}},C={args:{items:void 0,selectionMode:`single`,defaultSelectedKeys:[`apple`],children:y.jsxs(y.Fragment,{children:[y.jsxs(f,{id:`apple`,children:[y.jsx(c,{slot:`label`,children:`Äpple`}),y.jsx(c,{slot:`description`,children:`Sött och krispigt`})]}),y.jsxs(f,{id:`lemon`,children:[y.jsx(c,{slot:`label`,children:`Citron`}),y.jsx(c,{slot:`description`,children:`Surt och saftigt`})]}),y.jsxs(f,{id:`durian`,isDisabled:!0,children:[y.jsx(c,{slot:`label`,children:`Durian`}),y.jsx(c,{slot:`description`,children:`Slut i lager`})]})]})}},w={args:{...C.args,selectionMode:`multiple`,defaultSelectedKeys:[`apple`,`lemon`]}},T={tags:[`!autodocs`,`!snapshot`],args:{virtualized:!1},render:e=>y.jsx(d,{...e,items:void 0,children:y.jsxs(h,{children:[y.jsx(g,{children:`Sektion 1`}),y.jsx(f,{id:`item-1`,children:`Item 1`}),y.jsx(f,{id:`item-2`,children:`Item 2`})]})})},E=[`SelectionModeSingle`,`Sectioned`,`TextSlots`,`TextSlotsMultiple`,`NotVirtualized`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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