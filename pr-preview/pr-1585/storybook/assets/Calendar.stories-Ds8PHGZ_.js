import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{F as t,H as n,W as r,Y as i,ln as a,n as o,v as s,y as c}from"./iframe-l-twMz_b.js";import{n as l,t as u}from"./Calendar-DLt3SiS1.js";var d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{d=a(),c(),i(),l(),f=o(),p={component:u,render:e=>{let[t,n]=d.useState(null);return f.jsx(u,{value:t,onChange:n,...e})},title:`Components/Calendar`,tags:[`autodocs`]},m={},h={args:{isDisabled:!0},parameters:{a11y:{context:`body`,config:{rules:[{id:`color-contrast`,enabled:!1}]},options:{rules:{"color-contrast":{enabled:!1}}}}}},g={args:{isReadOnly:!0,value:new s(1995,5,29)}},_={args:{isInvalid:!0,errorMessage:`Något gick fel`}},v={args:{isDateUnavailable:e=>t(e,`sv-SE`)}},y={args:{showMonthYearPicker:!0}},b={tags:[`!autodocs`,`!snapshot`],render:e=>{let[t,i]=d.useState([]);return f.jsxs(`div`,{children:[f.jsx(u,{...e,selectionMode:`multiple`,value:t,onChange:i,defaultFocusedValue:r(n())}),f.jsxs(`p`,{children:[t.length,` valda datum`]})]})}},x=[`Primary`,`Disabled`,`ReadOnly`,`Invalid`,`UnavailableWeekends`,`WithMonthYearPicker`,`MultiSelect`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    isDisabled: true
  },
  parameters: {
    a11y: {
      context: 'body',
      config: {
        rules: [{
          // Dont check for color contrast on disabled elements
          id: 'color-contrast',
          enabled: false
        }]
      },
      options: {
        rules: {
          'color-contrast': {
            enabled: false
          }
        }
      } satisfies RunOptions
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isReadOnly: true,
    value: new CalendarDate(1995, 5, 29)
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    isInvalid: true,
    errorMessage: 'Något gick fel'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    isDateUnavailable: date => isWeekend(date, 'sv-SE')
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    showMonthYearPicker: true
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', '!snapshot'],
  render: args => {
    const [selectedDates, setSelectedDates] = useState<readonly DateValue[]>([]);
    return <div>
        <Calendar<'multiple'> {...args} selectionMode='multiple' value={selectedDates} onChange={setSelectedDates} defaultFocusedValue={today(getLocalTimeZone())} />
        <p>{selectedDates.length} valda datum</p>
      </div>;
  }
}`,...b.parameters?.docs?.source}}}})))()}S();export{h as Disabled,_ as Invalid,b as MultiSelect,m as Primary,g as ReadOnly,v as UnavailableWeekends,y as WithMonthYearPicker,x as __namedExportsOrder,p as default};