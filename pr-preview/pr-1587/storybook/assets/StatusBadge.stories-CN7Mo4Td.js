import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{a as n,i as r,n as i,o as a,r as o,s,t as c}from"./Table-x8onOi_a.js";import{n as l,t as u}from"./clsx-CRLSYZsH.js";import{n as d}from"./iframe-DOvvdfPp.js";var f,p,m,h,g,_;function v(){return(v=e((()=>{f=`_statusBadge_he388_1`,p=`_success_he388_17`,m=`_info_he388_22`,h=`_important_he388_27`,g=`_warning_he388_32`,_={statusBadge:f,success:p,info:m,important:h,warning:g}})))()}var y,b;function x(){return(x=e((()=>{t(),l(),v(),y=d(),b=({children:e,className:t,type:n,...r})=>(0,y.jsx)(`span`,{className:u(_.statusBadge,n&&_[n],t),...r,children:e}),b.__docgenInfo={description:``,methods:[],displayName:`StatusBadge`,props:{children:{required:!0,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`The status as text, e.g. "Done". The color only adds emphasis, so the text must make sense on its own`},type:{required:!1,tsType:{name:`union`,raw:`'success' | 'info' | 'important' | 'warning'`,elements:[{name:`literal`,value:`'success'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'important'`},{name:`literal`,value:`'warning'`}]},description:`Status color. Without it, the badge is neutral`}}}})))()}var S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{x(),s(),S=d(),C={component:b,title:`Components/StatusBadge`,tags:[`autodocs`],parameters:{layout:`centered`,docs:{description:{component:"\n**Spike:** a static status label, e.g. in a table cell, a list or a card. It sits inline with the text and takes an optional `type`: `success`, `info`, `important` or `warning` (same names and colors as InfoBanner). Without `type` it's neutral.\n\nThe color only adds emphasis, so the text has to carry the status on its own.\n\nStatusBadge is never interactive: no `onClick`, hover or focus. Related components:\n\n- **Badge** in a `BadgeContainer` is a notification, the red bubble on the corner of an icon.\n- **Tag** in a TagGroup is for items the user can select or remove.\n"}}},args:{children:`In progress`}},w={},T={render:()=>(0,S.jsxs)(`div`,{style:{display:`flex`,gap:`0.5rem`,flexWrap:`wrap`},children:[(0,S.jsx)(b,{children:`New`}),(0,S.jsx)(b,{type:`success`,children:`Done`}),(0,S.jsx)(b,{type:`info`,children:`In progress`}),(0,S.jsx)(b,{type:`important`,children:`Waiting`}),(0,S.jsx)(b,{type:`warning`,children:`Rejected`})]})},E={render:()=>(0,S.jsxs)(`p`,{style:{maxWidth:`20rem`},children:[`The case has been `,(0,S.jsx)(b,{type:`info`,children:`In progress`}),` `,`since 3 March.`]})},D=[{id:1,number:`2026-0412`,type:`Application`,status:`success`,label:`Done`},{id:2,number:`2026-0413`,type:`Report`,status:`info`,label:`In progress`},{id:3,number:`2026-0414`,type:`Application`,status:`important`,label:`Awaiting reply`},{id:4,number:`2026-0415`,type:`Appeal`,status:`warning`,label:`Rejected`},{id:5,number:`2026-0416`,type:`Inquiry`,status:void 0,label:`New`}],O={parameters:{layout:`padded`},render:()=>(0,S.jsxs)(r,{"aria-label":`Cases`,children:[(0,S.jsxs)(a,{children:[(0,S.jsx)(i,{isRowHeader:!0,children:`Case`}),(0,S.jsx)(i,{children:`Type`}),(0,S.jsx)(i,{children:`Status`})]}),(0,S.jsx)(n,{items:D,children:e=>(0,S.jsxs)(o,{children:[(0,S.jsx)(c,{children:e.number}),(0,S.jsx)(c,{children:e.type}),(0,S.jsx)(c,{children:(0,S.jsx)(b,{type:e.status,children:e.label})})]})})]})},k=[`Primary`,`Types`,`InText`,`InTable`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap'
  }}>
      <StatusBadge>New</StatusBadge>
      <StatusBadge type='success'>Done</StatusBadge>
      <StatusBadge type='info'>In progress</StatusBadge>
      <StatusBadge type='important'>Waiting</StatusBadge>
      <StatusBadge type='warning'>Rejected</StatusBadge>
    </div>
}`,...T.parameters?.docs?.source},description:{story:`The status colors reuse the support tokens from InfoBanner`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <p style={{
    maxWidth: '20rem'
  }}>
      The case has been <StatusBadge type='info'>In progress</StatusBadge>{' '}
      since 3 March.
    </p>
}`,...E.parameters?.docs?.source},description:{story:`Inline with text, the badge follows the line instead of breaking out of it`,...E.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'padded'
  },
  render: () => <Table aria-label='Cases'>
      <TableHeader>
        <Column isRowHeader>Case</Column>
        <Column>Type</Column>
        <Column>Status</Column>
      </TableHeader>
      <TableBody items={cases}>
        {item => <Row>
            <Cell>{item.number}</Cell>
            <Cell>{item.type}</Cell>
            <Cell>
              <StatusBadge type={item.status}>{item.label}</StatusBadge>
            </Cell>
          </Row>}
      </TableBody>
    </Table>
}`,...O.parameters?.docs?.source},description:{story:`Scanning statuses in a table`,...O.parameters?.docs?.description}}}})))()}A();export{O as InTable,E as InText,w as Primary,T as Types,k as __namedExportsOrder,C as default};