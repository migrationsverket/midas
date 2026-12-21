import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{n,r}from"./CalendarDate-Bc3rqXiE.js";import{n as i,t as a}from"./clsx-DCdnwCma.js";import{a as o,i as s,n as c,o as l,r as u,t as d}from"./DateInput-IvkB3WPU.js";import{n as f,t as p}from"./FieldError-CGfNr6CN.js";import{a as m,i as h,l as g,n as _,o as v,r as y,s as b,t as x}from"./DatePickerPopover-8WorM2h7.js";import{i as S,n as C,r as w,t as T}from"./Label-CKcGx9OL.js";import{n as E,t as D}from"./Text-CHH5wcpH.js";import{n as O,t as k}from"./RangeCalendar-CQgETIXE.js";import{n as A}from"./iframe-fKoNd8mM.js";var j,M;function N(){return(N=e((()=>{t(),l(),j=A(),M=()=>(0,j.jsx)(`span`,{"aria-hidden":`true`,className:o.divider,children:`-`}),M.__docgenInfo={description:``,methods:[],displayName:`DateInputDivider`}})))()}var P,F;function I(){return(I=e((()=>{t(),g(),i(),h(),_(),c(),N(),s(),f(),C(),O(),E(),v(),S(),P=A(),F=({className:e,description:t,errorMessage:n,errorPosition:r=`top`,label:i,popover:o,isClearable:s=!1,isReadOnly:c,isDisabled:l,size:f,...h})=>(0,P.jsxs)(b,{className:a(m.datePicker,e),isReadOnly:c,isDisabled:l,...h,children:[(0,P.jsx)(w,{popover:o,children:i&&(0,P.jsx)(T,{children:i})}),t&&(0,P.jsx)(D,{slot:`description`,children:t}),r===`top`&&(0,P.jsx)(p,{children:n}),(0,P.jsxs)(y,{isClearable:s,isReadOnly:c,isDisabled:l,size:f,...h,children:[(0,P.jsx)(d,{slot:`start`,children:e=>(0,P.jsx)(u,{segment:e})}),(0,P.jsx)(M,{}),(0,P.jsx)(d,{slot:`end`,children:e=>(0,P.jsx)(u,{segment:e})})]}),r===`bottom`&&(0,P.jsx)(p,{children:n}),(0,P.jsx)(x,{children:(0,P.jsx)(k,{weeksInMonth:6})})]}),F.__docgenInfo={description:``,methods:[],displayName:`DateRangePicker`,props:{description:{required:!1,tsType:{name:`string`},description:``},errorMessage:{required:!1,tsType:{name:`union`,raw:`string | ((validation: ValidationResult) => string)`,elements:[{name:`string`},{name:`unknown`}]},description:``},errorPosition:{required:!1,tsType:{name:`union`,raw:`'top' | 'bottom'`,elements:[{name:`literal`,value:`'top'`},{name:`literal`,value:`'bottom'`}]},description:`The position of the error message
@default 'top'`,defaultValue:{value:`'top'`,computed:!1}},label:{required:!1,tsType:{name:`string`},description:``},size:{required:!1,tsType:{name:`union`,raw:`'large' | 'medium'`,elements:[{name:`literal`,value:`'large'`},{name:`literal`,value:`'medium'`}]},description:`Component size (large: height 48px, medium: height 40px)
 @default 'large'`},popover:{required:!1,tsType:{name:`InfoPopoverProps`},description:`An assistive text that helps the user understand the field better. Will be hidden in a popover with an info icon button.`},isClearable:{required:!1,tsType:{name:`boolean`},description:`Show a clear button to remove the selected date range
@default false`,defaultValue:{value:`false`,computed:!1}}},composes:[`AriaDateRangePickerProps`]}})))()}var L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{r(),I(),L=A(),R={component:F,title:`Components/DatePicker/DateRangePicker`,tags:[`autodocs`],parameters:{a11y:{config:{rules:[{id:`color-contrast`,selector:`[data-placeholder="true"]`,enabled:!1}]},options:{rules:{"color-contrast":{enabled:!1}}}}},args:{label:`Välj datum`,description:`Beskrivning`,errorMessage:`Felmeddelande`,errorPosition:`top`}},z=e=>({...e,args:{...e.args,defaultOpen:!0},parameters:{a11y:{test:`todo`}},decorators:[e=>(0,L.jsx)(`div`,{style:{minHeight:`32rem`},children:(0,L.jsx)(e,{})})]}),B={},V={args:{isDisabled:!0}},H={args:{isReadOnly:!0,defaultValue:{start:new n(1995,5,29),end:new n(2025,5,29)}}},U={args:{isInvalid:!0}},W={args:{isClearable:!0,defaultValue:{start:new n(1995,5,29),end:new n(2025,5,29)}}},G={args:{isDateUnavailable:(e,t)=>t!==null&&Math.abs(e.compare(t))>7}},K={...z(B),tags:[`!dev`,`!autodocs`]},q={...z(W),tags:[`!dev`,`!autodocs`]},J={decorators:[e=>(0,L.jsx)(`div`,{style:{display:`flex`},children:(0,L.jsx)(e,{})})]},Y=[`Primary`,`Disabled`,`ReadOnly`,`Invalid`,`WithClearButton`,`MaxRangeDuration`,`PrimaryOpen`,`WithClearButtonOpen`,`InFlexRow`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    isDisabled: true
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    isReadOnly: true,
    defaultValue: {
      start: new CalendarDate(1995, 5, 29),
      end: new CalendarDate(2025, 5, 29)
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    isInvalid: true
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    isClearable: true,
    defaultValue: {
      start: new CalendarDate(1995, 5, 29),
      end: new CalendarDate(2025, 5, 29)
    }
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    isDateUnavailable: (date, anchorDate) => anchorDate !== null && Math.abs(date.compare(anchorDate)) > 7
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...open(Primary),
  tags: ['!dev', '!autodocs']
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  ...open(WithClearButton),
  tags: ['!dev', '!autodocs']
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    display: 'flex'
  }}>
        <Story />
      </div>]
}`,...J.parameters?.docs?.source},description:{story:`Fills the width in a container that sizes to its content, like a row of
filters, the same way as the other fields`,...J.parameters?.docs?.description}}}})))()}X();export{V as Disabled,J as InFlexRow,U as Invalid,G as MaxRangeDuration,B as Primary,K as PrimaryOpen,H as ReadOnly,W as WithClearButton,q as WithClearButtonOpen,Y as __namedExportsOrder,R as default};