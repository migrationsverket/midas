import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{ln as t,n,v as r,y as i}from"./iframe-DgAj_W1Y.js";import{n as a,t as o}from"./clsx-BqACmAP7.js";import{a as s,i as c,n as l,o as u,r as d,t as f}from"./DateInput-CjNg2LF1.js";import{n as p,t as m}from"./FieldError-CPWf1HYD.js";import{a as h,i as g,l as _,n as v,o as y,r as b,s as x,t as S}from"./DatePickerPopover-C2fSTomP.js";import{i as C,n as w,r as T,t as E}from"./Label-gs5g80I6.js";import{n as D,t as O}from"./Text-CMf27_dq.js";import{n as k,t as A}from"./RangeCalendar-C-gR6Qo4.js";var j,M;function N(){return(N=e((()=>{t(),u(),j=n(),M=()=>j.jsx(`span`,{"aria-hidden":`true`,className:s.divider,children:`-`}),M.__docgenInfo={description:``,methods:[],displayName:`DateInputDivider`}})))()}var P,F;function I(){return(I=e((()=>{t(),_(),a(),g(),v(),l(),N(),c(),p(),w(),k(),D(),y(),C(),P=n(),F=({className:e,description:t,errorMessage:n,errorPosition:r=`top`,label:i,popover:a,isClearable:s=!1,isReadOnly:c,isDisabled:l,size:u,...p})=>P.jsxs(x,{className:o(h.datePicker,e),isReadOnly:c,isDisabled:l,...p,children:[P.jsx(T,{popover:a,children:i&&P.jsx(E,{children:i})}),t&&P.jsx(O,{slot:`description`,children:t}),r===`top`&&P.jsx(m,{children:n}),P.jsxs(b,{isClearable:s,isReadOnly:c,isDisabled:l,size:u,...p,children:[P.jsx(f,{slot:`start`,children:e=>P.jsx(d,{segment:e})}),P.jsx(M,{}),P.jsx(f,{slot:`end`,children:e=>P.jsx(d,{segment:e})})]}),r===`bottom`&&P.jsx(m,{children:n}),P.jsx(S,{children:P.jsx(A,{weeksInMonth:6})})]}),F.__docgenInfo={description:``,methods:[],displayName:`DateRangePicker`,props:{description:{required:!1,tsType:{name:`string`},description:``},errorMessage:{required:!1,tsType:{name:`union`,raw:`string | ((validation: ValidationResult) => string)`,elements:[{name:`string`},{name:`unknown`}]},description:``},errorPosition:{required:!1,tsType:{name:`union`,raw:`'top' | 'bottom'`,elements:[{name:`literal`,value:`'top'`},{name:`literal`,value:`'bottom'`}]},description:`The position of the error message
@default 'top'`,defaultValue:{value:`'top'`,computed:!1}},label:{required:!1,tsType:{name:`string`},description:``},size:{required:!1,tsType:{name:`union`,raw:`'large' | 'medium'`,elements:[{name:`literal`,value:`'large'`},{name:`literal`,value:`'medium'`}]},description:`Component size (large: height 48px, medium: height 40px)
 @default 'large'`},popover:{required:!1,tsType:{name:`InfoPopoverProps`},description:`An assistive text that helps the user understand the field better. Will be hidden in a popover with an info icon button.`},isClearable:{required:!1,tsType:{name:`boolean`},description:`Show a clear button to remove the selected date range
@default false`,defaultValue:{value:`false`,computed:!1}}},composes:[`AriaDateRangePickerProps`]}})))()}var L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{i(),I(),L=n(),R={component:F,title:`Components/DatePicker/DateRangePicker`,tags:[`autodocs`],parameters:{a11y:{config:{rules:[{id:`color-contrast`,selector:`[data-placeholder="true"]`,enabled:!1}]},options:{rules:{"color-contrast":{enabled:!1}}}}},args:{label:`Välj datum`,description:`Beskrivning`,errorMessage:`Felmeddelande`,errorPosition:`top`}},z=e=>({...e,args:{...e.args,defaultOpen:!0},parameters:{a11y:{test:`todo`}},decorators:[e=>L.jsx(`div`,{style:{minHeight:`32rem`},children:L.jsx(e,{})})]}),B={},V={args:{isDisabled:!0}},H={args:{isReadOnly:!0,defaultValue:{start:new r(1995,5,29),end:new r(2025,5,29)}}},U={args:{isInvalid:!0}},W={args:{isClearable:!0,defaultValue:{start:new r(1995,5,29),end:new r(2025,5,29)}}},G={args:{isDateUnavailable:(e,t)=>t!==null&&Math.abs(e.compare(t))>7}},K={...z(B),tags:[`!dev`,`!autodocs`]},q={...z(W),tags:[`!dev`,`!autodocs`]},J={decorators:[e=>L.jsx(`div`,{style:{display:`flex`},children:L.jsx(e,{})})]},Y=[`Primary`,`Disabled`,`ReadOnly`,`Invalid`,`WithClearButton`,`MaxRangeDuration`,`PrimaryOpen`,`WithClearButtonOpen`,`InFlexRow`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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