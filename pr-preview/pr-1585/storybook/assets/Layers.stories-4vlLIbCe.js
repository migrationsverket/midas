import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{n as t}from"./iframe-l-twMz_b.js";import{a as n,t as r}from"./Dialog-BN99T8H8.js";import{n as i,t as a}from"./SearchField-BtgVxwat.js";import{n as o,t as s}from"./Button-BDs1atW8.js";import{n as c,t as l}from"./Heading-8vw7w5yo.js";import{n as u,t as d}from"./Popover-CpbWtPjD.js";import{n as f,t as p}from"./Select-ClgX4u3o.js";import{n as m,t as h}from"./ListBoxItem-B05aLFgW.js";import{n as g,t as _}from"./TextField-DjJ41jjp.js";var v,y,b,x,S;function C(){return(C=e((()=>{n(),u(),g(),i(),f(),m(),c(),o(),v=t(),y={title:`Examples/Layers`,tags:[`autodocs`],argTypes:{},parameters:{docs:{description:{component:"Formulärfält väljer automatiskt rätt bakgrundsfärg beroende på vilken yta de ligger på — `field-01` direkt på sidbakgrunden, `field-02` på en yta som `Popover`. Detta sker via en CSS-variabelkedja, utan att komponenterna behöver några extra props. Samma auto-val gäller `isDisabled`."}}}},b=({isDisabled:e})=>v.jsxs(v.Fragment,{children:[v.jsx(_,{label:`Namn`,placeholder:`Anna Andersson`,isDisabled:e}),v.jsx(a,{placeholder:`Sök...`,isDisabled:e}),v.jsxs(p,{label:`Välj alternativ`,isDisabled:e,children:[v.jsx(h,{id:`a`,children:`Alternativ A`}),v.jsx(h,{id:`b`,children:`Alternativ B`})]})]}),x={args:{},render:()=>v.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`2rem`,alignItems:`start`},children:[v.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:[v.jsx(l,{level:3,children:`På sidbakgrund (field-01)`}),v.jsx(b,{}),v.jsx(l,{level:4,children:`Inaktiverad`}),v.jsx(b,{isDisabled:!0})]}),v.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:[v.jsx(l,{level:3,children:`I Popover (field-02)`}),v.jsxs(r,{defaultOpen:!0,children:[v.jsx(s,{variant:`secondary`,children:`Öppna popover`}),v.jsx(d,{placement:`bottom start`,children:v.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:[v.jsx(b,{}),v.jsx(l,{level:4,children:`Inaktiverad`}),v.jsx(b,{isDisabled:!0})]})})]})]})]})},S=[`FieldLayers`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {},
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '2rem',
    alignItems: 'start'
  }}>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
        <Heading level={3}>På sidbakgrund (field-01)</Heading>
        <LayerFields />
        <Heading level={4}>Inaktiverad</Heading>
        <LayerFields isDisabled />
      </div>

      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
        <Heading level={3}>I Popover (field-02)</Heading>
        <DialogTrigger defaultOpen>
          <Button variant='secondary'>Öppna popover</Button>
          <Popover placement='bottom start'>
            <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
              <LayerFields />
              <Heading level={4}>Inaktiverad</Heading>
              <LayerFields isDisabled />
            </div>
          </Popover>
        </DialogTrigger>
      </div>
    </div>
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as FieldLayers,S as __namedExportsOrder,y as default};