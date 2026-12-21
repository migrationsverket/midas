import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{a as r,i,n as a,o,r as s,s as c,t as l}from"./Table-BQaruom9.js";import{n as u,t as d}from"./clsx-CRLSYZsH.js";import{n as f}from"./iframe-D5MK2iG7.js";var p,m,h,g,_,v;function y(){return(y=e((()=>{p=`_statusBadge_he388_1`,m=`_success_he388_17`,h=`_info_he388_22`,g=`_important_he388_27`,_=`_warning_he388_32`,v={statusBadge:p,success:m,info:h,important:g,warning:_}})))()}var b,x,S;function C(){return(C=e((()=>{b=t(n(),1),u(),y(),x=f(),S=b.forwardRef(({children:e,className:t,type:n,...r},i)=>(0,x.jsx)(`span`,{ref:i,className:d(v.statusBadge,n&&v[n],t),...r,children:e})),S.__docgenInfo={description:``,methods:[],displayName:`StatusBadge`,props:{children:{required:!0,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`The status as text, e.g. "Done". The color only adds emphasis, so the text must make sense on its own`},type:{required:!1,tsType:{name:`union`,raw:`'success' | 'info' | 'important' | 'warning'`,elements:[{name:`literal`,value:`'success'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'important'`},{name:`literal`,value:`'warning'`}]},description:`Status color. Without it, the badge is neutral`}}}})))()}var w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{C(),c(),w=f(),T={component:S,title:`Components/StatusBadge`,tags:[`autodocs`],parameters:{layout:`centered`,docs:{description:{component:"\n**Spike:** a static status label, e.g. in a table cell, a list or a card. It sits inline with the text and takes an optional `type`: `success`, `info`, `important` or `warning` (same names and colors as InfoBanner). Without `type` it's neutral.\n\nThe color only adds emphasis, so the text has to carry the status on its own.\n\nStatusBadge is never interactive: no `onClick`, hover or focus. Related components:\n\n- **Badge** in a `BadgeContainer` is a notification, the red bubble on the corner of an icon.\n- **Tag** in a TagGroup is for items the user can select or remove.\n"}}},args:{children:`In progress`}},E={},D={render:()=>(0,w.jsxs)(`div`,{style:{display:`flex`,gap:`0.5rem`,flexWrap:`wrap`},children:[(0,w.jsx)(S,{children:`New`}),(0,w.jsx)(S,{type:`success`,children:`Done`}),(0,w.jsx)(S,{type:`info`,children:`In progress`}),(0,w.jsx)(S,{type:`important`,children:`Waiting`}),(0,w.jsx)(S,{type:`warning`,children:`Rejected`})]})},O={render:()=>(0,w.jsxs)(`p`,{style:{maxWidth:`20rem`},children:[`The case has been `,(0,w.jsx)(S,{type:`info`,children:`In progress`}),` `,`since 3 March.`]})},k=[{id:1,number:`2026-0412`,type:`Application`,status:`success`,label:`Done`},{id:2,number:`2026-0413`,type:`Report`,status:`info`,label:`In progress`},{id:3,number:`2026-0414`,type:`Application`,status:`important`,label:`Awaiting reply`},{id:4,number:`2026-0415`,type:`Appeal`,status:`warning`,label:`Rejected`},{id:5,number:`2026-0416`,type:`Inquiry`,status:void 0,label:`New`}],A={parameters:{layout:`padded`},render:()=>(0,w.jsxs)(i,{"aria-label":`Cases`,children:[(0,w.jsxs)(o,{children:[(0,w.jsx)(a,{isRowHeader:!0,children:`Case`}),(0,w.jsx)(a,{children:`Type`}),(0,w.jsx)(a,{children:`Status`})]}),(0,w.jsx)(r,{items:k,children:e=>(0,w.jsxs)(s,{children:[(0,w.jsx)(l,{children:e.number}),(0,w.jsx)(l,{children:e.type}),(0,w.jsx)(l,{children:(0,w.jsx)(S,{type:e.status,children:e.label})})]})})]})},j=[`Primary`,`Types`,`InText`,`InTable`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:`The status colors reuse the support tokens from InfoBanner`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <p style={{
    maxWidth: '20rem'
  }}>
      The case has been <StatusBadge type='info'>In progress</StatusBadge>{' '}
      since 3 March.
    </p>
}`,...O.parameters?.docs?.source},description:{story:`Inline with text, the badge follows the line instead of breaking out of it`,...O.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:`Scanning statuses in a table`,...A.parameters?.docs?.description}}}})))()}M();export{A as InTable,O as InText,E as Primary,D as Types,j as __namedExportsOrder,T as default};