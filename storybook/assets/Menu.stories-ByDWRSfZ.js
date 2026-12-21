import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{ln as n,n as r}from"./iframe-B_LCzC5M.js";import{$ as ee,I as te,L as ne,P as re,et as i,z as a}from"./useLoadMoreSentinel-Bj5zIUqm.js";import{c as o,d as s,h as ie,m as c,o as l,u as ae}from"./Dialog-BPVyfJSL.js";import{n as u,t as d}from"./clsx-CDLecUkv.js";import{n as oe,t as f}from"./Button-D0PmWuvK.js";import{n as p,t as m}from"./ellipsis-vertical-B8OYFz3K.js";import{a as h,i as se,n as ce,o as g,r as _,t as v}from"./MenuPopover-7Lx-yI9_.js";import{n as le,t as y}from"./MenuItem-Ccsr7i7B.js";import{n as ue,t as b}from"./Text-B1FGL_QS.js";import{n as de,t as x}from"./childrenSource-BlSRDGZ3.js";var S,C;function w(){return(w=e((()=>{a(),u(),g(),S=r(),C=({className:e,...t})=>S.jsx(ne,{className:d(e,h.menuSectionHeader),...t}),C.__docgenInfo={description:``,methods:[],displayName:`MenuHeader`}})))()}var T,E;function D(){return(D=e((()=>{u(),s(),g(),T=r(),E=({className:e,...t})=>T.jsx(o,{className:d(e,h.menuSection),...t}),E.__docgenInfo={description:``,methods:[],displayName:`MenuSection`}})))()}var O,k;function A(){return(A=e((()=>{te(),u(),g(),O=r(),k=({className:e,...t})=>O.jsx(re,{className:d(e,h.separator),...t}),k.__docgenInfo={description:``,methods:[],displayName:`Separator`}})))()}var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{i(),ie(),s(),p(),j=t(n(),1),se(),w(),le(),oe(),ce(),ue(),D(),A(),de(),M=r(),N=(e,t=!1)=>M.jsxs(l,{defaultOpen:t,children:[M.jsx(f,{"aria-label":`Menu`,variant:`icon`,size:e.size,children:M.jsx(m,{size:20})}),M.jsx(v,{children:M.jsx(_,{...e})})]}),P=e=>({...e,render:e=>M.jsx(`div`,{style:{minHeight:`25rem`},children:N(e,!0)})}),F={title:`Components/Menu`,component:_,subcomponents:{MenuItem:y},render:e=>N(e),parameters:x(`Menu`,`{item => <MenuItem {...item}>{item.name}</MenuItem>}`),args:{children:e=>M.jsx(y,{...e,children:e.name}),items:[{id:0,name:`Open`},{id:1,name:`Rename...`},{id:2,name:`Duplicate`},{id:3,name:`Share...`},{id:4,name:`Delete...`}]}},I={},L={args:{selectionMode:`single`},render:e=>{let[t,n]=j.useState(new Set([`center`]));return M.jsxs(M.Fragment,{children:[M.jsxs(l,{children:[M.jsx(f,{"aria-label":`Menu`,variant:`icon`,size:e.size,children:M.jsx(m,{size:20})}),M.jsx(v,{children:M.jsxs(_,{...e,selectedKeys:t,onSelectionChange:n,children:[M.jsx(y,{id:`left`,children:`Left`}),M.jsx(y,{id:`center`,children:`Center`}),M.jsx(y,{id:`right`,children:`Right`})]})})]}),M.jsxs(b,{children:[`Current selection (controlled): `,[...t].join(`, `)]})]})}},R={args:{selectionMode:`multiple`},render:e=>{let[t,n]=j.useState(new Set([`sidebar`,`console`]));return M.jsxs(M.Fragment,{children:[M.jsxs(l,{children:[M.jsx(f,{"aria-label":`Menu`,variant:`icon`,size:e.size,children:M.jsx(m,{size:20})}),M.jsx(v,{children:M.jsxs(_,{...e,selectedKeys:t,onSelectionChange:n,children:[M.jsx(y,{id:`sidebar`,children:`Sidebar`}),M.jsx(y,{id:`searchbar`,children:`Searchbar`}),M.jsx(y,{id:`tools`,children:`Tools`}),M.jsx(y,{id:`console`,children:`Console`})]})})]}),M.jsxs(b,{children:[`Current selection (controlled):`,t===`all`?`all`:[...t].join(`, `)]})]})}},z={parameters:x(`Menu`,`{section => (
  <MenuSection>
    <MenuHeader>{section.name}</MenuHeader>
    <Collection items={section.children}>
      {item => <MenuItem>{item.name}</MenuItem>}
    </Collection>
  </MenuSection>
)}`),args:{items:[{name:`Left Panel`,id:`left`,children:[{id:1,name:`Final Copy (1)`}]},{name:`Right Panel`,id:`right`,children:[{id:2,name:`index.ts`},{id:3,name:`package.json`},{id:4,name:`license.txt`}]}],children:e=>M.jsxs(E,{children:[M.jsx(C,{children:e.name}),M.jsx(ee,{items:e.children,children:e=>M.jsx(y,{children:e.name})})]})}},B={args:{children:M.jsxs(M.Fragment,{children:[M.jsx(y,{children:`New…`}),M.jsx(y,{children:`Open…`}),M.jsx(k,{}),M.jsx(y,{children:`Save`}),M.jsx(y,{children:`Save as…`}),M.jsx(y,{children:`Rename…`}),M.jsx(k,{}),M.jsx(y,{children:`Page setup…`}),M.jsx(y,{children:`Print…`})]})}},V={args:{children:M.jsxs(M.Fragment,{children:[M.jsxs(y,{textValue:`Copy`,children:[M.jsx(b,{slot:`label`,children:`Copy`}),M.jsx(b,{slot:`description`,children:`Copy the selected text`}),M.jsx(c,{children:`⌘C`})]}),M.jsxs(y,{textValue:`Cut`,children:[M.jsx(b,{slot:`label`,children:`Cut`}),M.jsx(b,{slot:`description`,children:`Cut the selected text`}),M.jsx(c,{children:`⌘X`})]}),M.jsxs(y,{textValue:`Paste`,children:[M.jsx(b,{slot:`label`,children:`Paste`}),M.jsx(b,{slot:`description`,children:`Paste the copied text`}),M.jsx(c,{children:`⌘V`})]})]})}},H={args:{selectionMode:`multiple`,children:M.jsxs(M.Fragment,{children:[M.jsxs(y,{textValue:`Copy`,children:[M.jsx(b,{slot:`label`,children:`Copy`}),M.jsx(b,{slot:`description`,children:`Copy the selected text`})]}),M.jsxs(y,{textValue:`Cut`,children:[M.jsx(b,{slot:`label`,children:`Cut`}),M.jsx(b,{slot:`description`,children:`Cut the selected text`})]}),M.jsxs(y,{textValue:`Paste`,children:[M.jsx(b,{slot:`label`,children:`Paste`}),M.jsx(b,{slot:`description`,children:`Paste the copied text`})]})]})}},U={args:{items:[{id:0,name:`Copy`},{id:1,name:`Cut`},{id:2,name:`Paste`,isDisabled:!0}]}},W={args:{items:[{id:`0`,name:`Menu item`},{id:`1`,name:`Menu item`},{id:`2`,name:`Menu item`},{id:`3`,name:`Sub menu`,children:[{id:`31`,name:`Sub menu item`},{id:`32`,name:`Sub menu item`},{id:`33`,name:`Sub menu item`}]},{id:`4`,name:`Other menu item`}],children:function e(t){return t.children?M.jsxs(ae,{children:[M.jsx(y,{children:t.name},t.name),M.jsx(v,{children:M.jsx(_,{items:t.children,children:t=>e(t)})})]}):M.jsx(y,{children:t.name},t.name)}}},G={...P(I),tags:[`!dev`,`!autodocs`]},K={...P(z),tags:[`!dev`,`!autodocs`]},q={...P(B),tags:[`!dev`,`!autodocs`]},J={...P(V),tags:[`!dev`,`!autodocs`]},Y={...P(H),tags:[`!dev`,`!autodocs`]},X={...P(U),tags:[`!dev`,`!autodocs`]},Z={...P(W),tags:[`!dev`,`!autodocs`]},Q=[`Primary`,`ControlledSingleSelection`,`ControlledMultipleSelection`,`Sections`,`Separators`,`TextSlots`,`MultiSelectWithDescriptions`,`DisabledItems`,`SubMenus`,`PrimaryOpen`,`SectionsOpen`,`SeparatorsOpen`,`TextSlotsOpen`,`MultiSelectWithDescriptionsOpen`,`DisabledItemsOpen`,`SubMenusOpen`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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