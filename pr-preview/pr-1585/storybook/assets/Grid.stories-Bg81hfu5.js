import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{n as t}from"./iframe-C5MUq2Xr.js";import{n,t as r}from"./Text-Cm4Gk2gA.js";import{o as i,r as a,s as o,t as s}from"./Card-Coos2qa0.js";import{n as c,t as l}from"./GridItem-BHBJ7CAN.js";import{n as u,t as d}from"./Grid-CZrC7ATB.js";import{n as f,t as p}from"./TextField-Bfnl-9qQ.js";var m,h,g,_,v,y;function b(){return(b=e((()=>{u(),c(),f(),o(),n(),m=t(),h={component:d,subcomponents:{GridItem:l},title:`Components/Grid`,tags:[`autodocs`],parameters:{layout:`fullscreen`},argTypes:{isContained:{control:{type:`boolean`}},removeMargins:{control:{type:`boolean`}}}},g={args:{},render:({...e})=>m.jsxs(d,{...e,children:[m.jsx(l,{children:m.jsx(p,{label:`Ditt meddelande`,description:`Skriv ett litet meddelande`})}),m.jsx(l,{size:{xs:12,sm:6,md:6},children:m.jsx(s,{children:m.jsxs(a,{children:[m.jsx(i,{children:`Dina uppgifter`}),m.jsx(r,{children:`Namn: Namn Namnsson`})]})})}),m.jsx(l,{size:{xs:12,sm:6,md:12,lg:6,xl:12},children:m.jsx(s,{children:m.jsxs(a,{children:[m.jsx(i,{children:`Dina uppgifter`}),m.jsx(r,{children:`Namn: Namn Namnsson`})]})})}),m.jsx(l,{size:{xs:12,sm:5,md:6},children:m.jsx(p,{label:`Ditt meddelande`,description:`Skriv ett litet meddelande`})}),m.jsx(l,{size:{xs:12,sm:5,md:6},children:m.jsx(p,{label:`Ditt meddelande`,description:`Skriv ett litet meddelande`})}),m.jsx(l,{size:`auto`,children:m.jsx(s,{children:m.jsxs(a,{children:[m.jsx(i,{children:`Dina uppgifter`}),m.jsx(r,{children:`Namn: Namn Namnsson`})]})})}),m.jsx(l,{children:m.jsx(s,{children:m.jsxs(a,{children:[m.jsx(i,{children:`Dina uppgifter`}),m.jsx(r,{children:`Namn: Namn Namnsson`})]})})})]})},_=[[12],[6,6],[4,4,4],[3,3,3,3]],v={tags:[`!dev`,`!autodocs`,`!snapshot`],parameters:{indexPreview:{width:`640px`}},render:e=>m.jsx(d,{...e,children:_.flatMap((e,t)=>e.map((e,n)=>m.jsx(l,{size:e,children:m.jsx(`div`,{style:{height:32,backgroundColor:`var(--midas-border-color-subtle)`}})},`${t}-${n}`)))})},y=[`Primary`,`Preview`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {},
  render: ({
    ...args
  }) => <Grid {...args}>
      <GridItem>
        <TextField label='Ditt meddelande' description='Skriv ett litet meddelande' />
      </GridItem>
      <GridItem size={{
      xs: 12,
      sm: 6,
      md: 6
    }}>
        <Card>
          <CardContent>
            <CardTitle>Dina uppgifter</CardTitle>
            <Text>Namn: Namn Namnsson</Text>
          </CardContent>
        </Card>
      </GridItem>
      <GridItem size={{
      xs: 12,
      sm: 6,
      md: 12,
      lg: 6,
      xl: 12
    }}>
        <Card>
          <CardContent>
            <CardTitle>Dina uppgifter</CardTitle>
            <Text>Namn: Namn Namnsson</Text>
          </CardContent>
        </Card>
      </GridItem>
      <GridItem size={{
      xs: 12,
      sm: 5,
      md: 6
    }}>
        <TextField label='Ditt meddelande' description='Skriv ett litet meddelande' />
      </GridItem>
      <GridItem size={{
      xs: 12,
      sm: 5,
      md: 6
    }}>
        <TextField label='Ditt meddelande' description='Skriv ett litet meddelande' />
      </GridItem>
      <GridItem size='auto'>
        <Card>
          <CardContent>
            <CardTitle>Dina uppgifter</CardTitle>
            <Text>Namn: Namn Namnsson</Text>
          </CardContent>
        </Card>
      </GridItem>
      <GridItem>
        <Card>
          <CardContent>
            <CardTitle>Dina uppgifter</CardTitle>
            <Text>Namn: Namn Namnsson</Text>
          </CardContent>
        </Card>
      </GridItem>
    </Grid>
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!snapshot'],
  // Empty boxes, so the columns themselves are what the preview shows
  parameters: {
    indexPreview: {
      width: '640px'
    }
  },
  render: args => <Grid {...args}>
      {previewRows.flatMap((row, rowIndex) => row.map((size, index) => <GridItem key={\`\${rowIndex}-\${index}\`} size={size}>
            <div style={{
        height: 32,
        backgroundColor: 'var(--midas-border-color-subtle)'
      }} />
          </GridItem>))}
    </Grid>
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Preview,g as Primary,y as __namedExportsOrder,h as default};