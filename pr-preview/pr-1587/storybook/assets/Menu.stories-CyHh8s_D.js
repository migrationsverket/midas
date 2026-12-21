import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{U as ee,W as te}from"./useLoadMoreSentinel-EwgKIw3z.js";import{a as ne,c as re,s as ie,u as r}from"./getItemCount-BNVQWn0w.js";import{c as i,d as a,h as ae,m as o,o as s,u as oe}from"./Dialog-C3GR4Wkb.js";import{n as c,t as l}from"./clsx-CRLSYZsH.js";import{n as se,t as u}from"./Button-BkIJivFQ.js";import{n as d,t as f}from"./ellipsis-vertical-eA_heGCA.js";import{a as p,i as m,n as ce,o as h,r as g,t as _}from"./MenuPopover-Bva6evU2.js";import{n as le,t as v}from"./MenuItem-Z00P_VtE.js";import{n as ue,t as y}from"./Text-zdi-eTX1.js";import{n as b}from"./iframe-D5MK2iG7.js";import{n as de,t as x}from"./childrenSource-Hmbgjm9e.js";var S,C;function w(){return(w=e((()=>{r(),c(),h(),S=b(),C=({className:e,...t})=>(0,S.jsx)(re,{className:l(e,p.menuSectionHeader),...t}),C.__docgenInfo={description:``,methods:[],displayName:`MenuHeader`}})))()}var T,E;function D(){return(D=e((()=>{c(),a(),h(),T=b(),E=({className:e,...t})=>(0,T.jsx)(i,{className:l(e,p.menuSection),...t}),E.__docgenInfo={description:``,methods:[],displayName:`MenuSection`}})))()}var O,k;function A(){return(A=e((()=>{ie(),c(),h(),O=b(),k=({className:e,...t})=>(0,O.jsx)(ne,{className:l(e,p.separator),...t}),k.__docgenInfo={description:``,methods:[],displayName:`Separator`}})))()}var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{te(),ae(),a(),d(),j=t(n(),1),m(),w(),le(),se(),ce(),ue(),D(),A(),de(),M=b(),N=(e,t=!1)=>(0,M.jsxs)(s,{defaultOpen:t,children:[(0,M.jsx)(u,{"aria-label":`Menu`,variant:`icon`,size:e.size,children:(0,M.jsx)(f,{size:20})}),(0,M.jsx)(_,{children:(0,M.jsx)(g,{...e})})]}),P=e=>({...e,render:e=>(0,M.jsx)(`div`,{style:{minHeight:`25rem`},children:N(e,!0)})}),F={title:`Components/Menu`,component:g,subcomponents:{MenuItem:v},render:e=>N(e),parameters:x(`Menu`,`{item => <MenuItem {...item}>{item.name}</MenuItem>}`),args:{children:e=>(0,M.jsx)(v,{...e,children:e.name}),items:[{id:0,name:`Open`},{id:1,name:`Rename...`},{id:2,name:`Duplicate`},{id:3,name:`Share...`},{id:4,name:`Delete...`}]}},I={},L={args:{selectionMode:`single`},render:e=>{let[t,n]=j.useState(new Set([`center`]));return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(s,{children:[(0,M.jsx)(u,{"aria-label":`Menu`,variant:`icon`,size:e.size,children:(0,M.jsx)(f,{size:20})}),(0,M.jsx)(_,{children:(0,M.jsxs)(g,{...e,selectedKeys:t,onSelectionChange:n,children:[(0,M.jsx)(v,{id:`left`,children:`Left`}),(0,M.jsx)(v,{id:`center`,children:`Center`}),(0,M.jsx)(v,{id:`right`,children:`Right`})]})})]}),(0,M.jsxs)(y,{children:[`Current selection (controlled): `,[...t].join(`, `)]})]})}},R={args:{selectionMode:`multiple`},render:e=>{let[t,n]=j.useState(new Set([`sidebar`,`console`]));return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(s,{children:[(0,M.jsx)(u,{"aria-label":`Menu`,variant:`icon`,size:e.size,children:(0,M.jsx)(f,{size:20})}),(0,M.jsx)(_,{children:(0,M.jsxs)(g,{...e,selectedKeys:t,onSelectionChange:n,children:[(0,M.jsx)(v,{id:`sidebar`,children:`Sidebar`}),(0,M.jsx)(v,{id:`searchbar`,children:`Searchbar`}),(0,M.jsx)(v,{id:`tools`,children:`Tools`}),(0,M.jsx)(v,{id:`console`,children:`Console`})]})})]}),(0,M.jsxs)(y,{children:[`Current selection (controlled):`,t===`all`?`all`:[...t].join(`, `)]})]})}},z={parameters:x(`Menu`,`{section => (
  <MenuSection>
    <MenuHeader>{section.name}</MenuHeader>
    <Collection items={section.children}>
      {item => <MenuItem>{item.name}</MenuItem>}
    </Collection>
  </MenuSection>
)}`),args:{items:[{name:`Left Panel`,id:`left`,children:[{id:1,name:`Final Copy (1)`}]},{name:`Right Panel`,id:`right`,children:[{id:2,name:`index.ts`},{id:3,name:`package.json`},{id:4,name:`license.txt`}]}],children:e=>(0,M.jsxs)(E,{children:[(0,M.jsx)(C,{children:e.name}),(0,M.jsx)(ee,{items:e.children,children:e=>(0,M.jsx)(v,{children:e.name})})]})}},B={args:{children:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(v,{children:`New…`}),(0,M.jsx)(v,{children:`Open…`}),(0,M.jsx)(k,{}),(0,M.jsx)(v,{children:`Save`}),(0,M.jsx)(v,{children:`Save as…`}),(0,M.jsx)(v,{children:`Rename…`}),(0,M.jsx)(k,{}),(0,M.jsx)(v,{children:`Page setup…`}),(0,M.jsx)(v,{children:`Print…`})]})}},V={args:{children:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(v,{textValue:`Copy`,children:[(0,M.jsx)(y,{slot:`label`,children:`Copy`}),(0,M.jsx)(y,{slot:`description`,children:`Copy the selected text`}),(0,M.jsx)(o,{children:`⌘C`})]}),(0,M.jsxs)(v,{textValue:`Cut`,children:[(0,M.jsx)(y,{slot:`label`,children:`Cut`}),(0,M.jsx)(y,{slot:`description`,children:`Cut the selected text`}),(0,M.jsx)(o,{children:`⌘X`})]}),(0,M.jsxs)(v,{textValue:`Paste`,children:[(0,M.jsx)(y,{slot:`label`,children:`Paste`}),(0,M.jsx)(y,{slot:`description`,children:`Paste the copied text`}),(0,M.jsx)(o,{children:`⌘V`})]})]})}},H={args:{selectionMode:`multiple`,children:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(v,{textValue:`Copy`,children:[(0,M.jsx)(y,{slot:`label`,children:`Copy`}),(0,M.jsx)(y,{slot:`description`,children:`Copy the selected text`})]}),(0,M.jsxs)(v,{textValue:`Cut`,children:[(0,M.jsx)(y,{slot:`label`,children:`Cut`}),(0,M.jsx)(y,{slot:`description`,children:`Cut the selected text`})]}),(0,M.jsxs)(v,{textValue:`Paste`,children:[(0,M.jsx)(y,{slot:`label`,children:`Paste`}),(0,M.jsx)(y,{slot:`description`,children:`Paste the copied text`})]})]})}},U={args:{items:[{id:0,name:`Copy`},{id:1,name:`Cut`},{id:2,name:`Paste`,isDisabled:!0}]}},W={args:{items:[{id:`0`,name:`Menu item`},{id:`1`,name:`Menu item`},{id:`2`,name:`Menu item`},{id:`3`,name:`Sub menu`,children:[{id:`31`,name:`Sub menu item`},{id:`32`,name:`Sub menu item`},{id:`33`,name:`Sub menu item`}]},{id:`4`,name:`Other menu item`}],children:function e(t){return t.children?(0,M.jsxs)(oe,{children:[(0,M.jsx)(v,{children:t.name},t.name),(0,M.jsx)(_,{children:(0,M.jsx)(g,{items:t.children,children:t=>e(t)})})]}):(0,M.jsx)(v,{children:t.name},t.name)}}},G={...P(I),tags:[`!dev`,`!autodocs`]},K={...P(z),tags:[`!dev`,`!autodocs`]},q={...P(B),tags:[`!dev`,`!autodocs`]},J={...P(V),tags:[`!dev`,`!autodocs`]},Y={...P(H),tags:[`!dev`,`!autodocs`]},X={...P(U),tags:[`!dev`,`!autodocs`]},Z={...P(W),tags:[`!dev`,`!autodocs`]},Q=[`Primary`,`ControlledSingleSelection`,`ControlledMultipleSelection`,`Sections`,`Separators`,`TextSlots`,`MultiSelectWithDescriptions`,`DisabledItems`,`SubMenus`,`PrimaryOpen`,`SectionsOpen`,`SeparatorsOpen`,`TextSlotsOpen`,`MultiSelectWithDescriptionsOpen`,`DisabledItemsOpen`,`SubMenusOpen`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'single'
  },
  render: args => {
    const [selected, setSelected] = React.useState<Selection>(new Set(['center']));
    return <>
        <MenuTrigger>
          <Button aria-label='Menu' variant='icon' size={args.size}>
            <EllipsisVertical size={20} />
          </Button>
          <MenuPopover>
            <Menu {...args} selectedKeys={selected} onSelectionChange={setSelected}>
              <MenuItem id='left'>Left</MenuItem>
              <MenuItem id='center'>Center</MenuItem>
              <MenuItem id='right'>Right</MenuItem>
            </Menu>
          </MenuPopover>
        </MenuTrigger>
        <Text>Current selection (controlled): {[...selected].join(', ')}</Text>
      </>;
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'multiple'
  },
  render: args => {
    const [selected, setSelected] = React.useState<Selection>(new Set(['sidebar', 'console']));
    return <>
        <MenuTrigger>
          <Button aria-label='Menu' variant='icon' size={args.size}>
            <EllipsisVertical size={20} />
          </Button>
          <MenuPopover>
            <Menu {...args} selectedKeys={selected} onSelectionChange={setSelected}>
              <MenuItem id='sidebar'>Sidebar</MenuItem>
              <MenuItem id='searchbar'>Searchbar</MenuItem>
              <MenuItem id='tools'>Tools</MenuItem>
              <MenuItem id='console'>Console</MenuItem>
            </Menu>
          </MenuPopover>
        </MenuTrigger>
        <Text>
          Current selection (controlled):
          {selected === 'all' ? 'all' : [...selected].join(', ')}
        </Text>
      </>;
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  parameters: childrenSource('Menu', \`{section => (
  <MenuSection>
    <MenuHeader>{section.name}</MenuHeader>
    <Collection items={section.children}>
      {item => <MenuItem>{item.name}</MenuItem>}
    </Collection>
  </MenuSection>
)}\`),
  args: {
    items: [{
      name: 'Left Panel',
      id: 'left',
      children: [{
        id: 1,
        name: 'Final Copy (1)'
      }]
    }, {
      name: 'Right Panel',
      id: 'right',
      children: [{
        id: 2,
        name: 'index.ts'
      }, {
        id: 3,
        name: 'package.json'
      }, {
        id: 4,
        name: 'license.txt'
      }]
    }],
    children: section => <MenuSection>
        <MenuHeader>{section.name}</MenuHeader>
        <Collection items={section.children}>
          {item => <MenuItem>{item.name}</MenuItem>}
        </Collection>
      </MenuSection>
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <MenuItem>New…</MenuItem>
        <MenuItem>Open…</MenuItem>
        <Separator />
        <MenuItem>Save</MenuItem>
        <MenuItem>Save as…</MenuItem>
        <MenuItem>Rename…</MenuItem>
        <Separator />
        <MenuItem>Page setup…</MenuItem>
        <MenuItem>Print…</MenuItem>
      </>
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <MenuItem textValue='Copy'>
          <Text slot='label'>Copy</Text>
          <Text slot='description'>Copy the selected text</Text>
          <Keyboard>⌘C</Keyboard>
        </MenuItem>
        <MenuItem textValue='Cut'>
          <Text slot='label'>Cut</Text>
          <Text slot='description'>Cut the selected text</Text>
          <Keyboard>⌘X</Keyboard>
        </MenuItem>
        <MenuItem textValue='Paste'>
          <Text slot='label'>Paste</Text>
          <Text slot='description'>Paste the copied text</Text>
          <Keyboard>⌘V</Keyboard>
        </MenuItem>
      </>
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'multiple',
    children: <>
        <MenuItem textValue='Copy'>
          <Text slot='label'>Copy</Text>
          <Text slot='description'>Copy the selected text</Text>
        </MenuItem>
        <MenuItem textValue='Cut'>
          <Text slot='label'>Cut</Text>
          <Text slot='description'>Cut the selected text</Text>
        </MenuItem>
        <MenuItem textValue='Paste'>
          <Text slot='label'>Paste</Text>
          <Text slot='description'>Paste the copied text</Text>
        </MenuItem>
      </>
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      id: 0,
      name: 'Copy'
    }, {
      id: 1,
      name: 'Cut'
    }, {
      id: 2,
      name: 'Paste',
      isDisabled: true
    }]
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      id: '0',
      name: 'Menu item'
    }, {
      id: '1',
      name: 'Menu item'
    }, {
      id: '2',
      name: 'Menu item'
    }, {
      id: '3',
      name: 'Sub menu',
      children: [{
        id: '31',
        name: 'Sub menu item'
      }, {
        id: '32',
        name: 'Sub menu item'
      }, {
        id: '33',
        name: 'Sub menu item'
      }]
    }, {
      id: '4',
      name: 'Other menu item'
    }],
    children: function renderSubmenu(item) {
      return item.children ? <SubmenuTrigger>
          <MenuItem key={item.name}>{item.name}</MenuItem>
          <MenuPopover>
            <Menu items={item.children}>{item => renderSubmenu(item)}</Menu>
          </MenuPopover>
        </SubmenuTrigger> : <MenuItem key={item.name}>{item.name}</MenuItem>;
    }
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...open(Primary),
  tags: ['!dev', '!autodocs']
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...open(Sections),
  tags: ['!dev', '!autodocs']
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  ...open(Separators),
  tags: ['!dev', '!autodocs']
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  ...open(TextSlots),
  tags: ['!dev', '!autodocs']
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  ...open(MultiSelectWithDescriptions),
  tags: ['!dev', '!autodocs']
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  ...open(DisabledItems),
  tags: ['!dev', '!autodocs']
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  ...open(SubMenus),
  tags: ['!dev', '!autodocs']
}`,...Z.parameters?.docs?.source}}}})))()}$();export{R as ControlledMultipleSelection,L as ControlledSingleSelection,U as DisabledItems,X as DisabledItemsOpen,H as MultiSelectWithDescriptions,Y as MultiSelectWithDescriptionsOpen,I as Primary,G as PrimaryOpen,z as Sections,K as SectionsOpen,B as Separators,q as SeparatorsOpen,W as SubMenus,Z as SubMenusOpen,V as TextSlots,J as TextSlotsOpen,Q as __namedExportsOrder,F as default};