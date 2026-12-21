import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{n as t}from"./iframe-l-twMz_b.js";import{a as n,s as r}from"./useFormValidation-BGKVCDly.js";import{n as i,t as a}from"./Checkbox-CVItlp52.js";import{i as o,n as s,r as c,t as l}from"./RadioGroup-6P2lhqBB.js";import{n as u,t as d}from"./Button-BDs1atW8.js";import{n as f,t as p}from"./CheckboxGroup-DYtHojJC.js";import{n as m,t as h}from"./Select-ClgX4u3o.js";import{n as g,t as _}from"./ListBoxItem-B05aLFgW.js";import{n as v,t as y}from"./GridItem-pFmXOOaK.js";import{n as b,t as x}from"./Grid-WBQ0y-Ik.js";import{n as S,t as C}from"./TextField-DjJ41jjp.js";var w,T,E,D,O;function k(){return(k=e((()=>{r(),S(),b(),v(),i(),f(),o(),s(),m(),u(),g(),w=t(),T={component:n,title:`Examples/Form`,tags:[`autodocs`],argTypes:{}},E={args:{},render:()=>w.jsxs(x,{children:[w.jsx(y,{size:12,children:w.jsx(C,{label:`Ange ditt fullständiga namn`,description:`Glöm inte dina eventuella mellannamn!`})}),w.jsx(y,{size:12,children:w.jsx(C,{label:`Personnummmer`,description:`Anges på formen ÅÅMMDD-XXXX`})}),w.jsx(y,{size:12,children:w.jsx(h,{label:`Vilken är din favoritfrukt`,placeholder:`Välj en frukt`,selectionMode:`single`,items:[`Banan`,`Apple`,`Mango`].map(e=>({id:e,name:e})),children:e=>w.jsx(_,{...e,children:e.name})})}),w.jsx(y,{children:w.jsx(d,{children:`Skicka`})})]})},D={args:{},render:()=>{let e=[`A`,`B`,`C`];return w.jsx(`div`,{children:w.jsxs(x,{children:[w.jsx(y,{size:{xs:12,sm:6},children:w.jsx(l,{label:`Anledning`,description:`Ange anledning till att du söker i databasen`,children:[`Anledning A`,`Anledning B`,`Anledning C`].map(e=>w.jsx(c,{value:e,children:e},e))})}),w.jsx(y,{size:{xs:12,sm:6},children:w.jsx(p,{label:`Databas`,description:`Välj databas att söka i`,children:e.map(e=>w.jsx(a,{value:e,children:e},e))})}),w.jsx(y,{size:{xs:12,sm:6},children:w.jsx(C,{label:`Namn`,description:``})}),w.jsx(y,{size:{xs:12,sm:6},children:w.jsx(C,{label:`Personnummer`})}),w.jsx(y,{size:{xs:12,sm:6},children:w.jsx(h,{label:`Kön`,description:`Kan lämnas tomt`,placeholder:`Välj kön`,selectionMode:`single`,items:e.map(e=>({name:e,id:e})),children:e=>w.jsx(_,{...e,children:e.name})})}),w.jsx(y,{size:{xs:12,sm:6},children:w.jsx(C,{label:`Ärendekod`})}),w.jsx(y,{size:`auto`,children:w.jsx(d,{children:`Sök`})}),w.jsx(y,{size:`auto`,children:w.jsx(d,{variant:`secondary`,children:`Rensa`})})]})})}},O=[`SimpleForm`,`TwoColumnForm`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {},
  render: () => {
    const ITEMS = ['Banan', 'Apple', 'Mango'];
    return <Grid>
        <GridItem size={12}>
          <TextField label='Ange ditt fullständiga namn' description='Glöm inte dina eventuella mellannamn!' />
        </GridItem>
        <GridItem size={12}>
          <TextField label='Personnummmer' description='Anges på formen ÅÅMMDD-XXXX' />
        </GridItem>
        <GridItem size={12}>
          <Select label='Vilken är din favoritfrukt' placeholder='Välj en frukt' selectionMode='single' items={ITEMS.map(i => ({
          id: i,
          name: i
        }))}>
            {item => <ListBoxItem {...item}>{item.name}</ListBoxItem>}
          </Select>
        </GridItem>

        <GridItem>
          <Button>Skicka</Button>
        </GridItem>
      </Grid>;
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {},
  render: () => {
    const ITEMS = ['A', 'B', 'C'];
    const RADIOITEMS = ['Anledning A', 'Anledning B', 'Anledning C'];
    return <div>
        <Grid>
          <GridItem size={{
          xs: 12,
          sm: 6
        }}>
            <RadioGroup label='Anledning' description='Ange anledning till att du söker i databasen'>
              {RADIOITEMS.map((item: string) => <Radio value={item} key={item}>
                  {item}
                </Radio>)}
            </RadioGroup>
          </GridItem>
          <GridItem size={{
          xs: 12,
          sm: 6
        }}>
            <CheckboxGroup label='Databas' description='Välj databas att söka i'>
              {ITEMS.map((item: string) => <Checkbox value={item} key={item}>
                  {item}
                </Checkbox>)}
            </CheckboxGroup>
          </GridItem>
          <GridItem size={{
          xs: 12,
          sm: 6
        }}>
            <TextField label='Namn' description='' />
          </GridItem>
          <GridItem size={{
          xs: 12,
          sm: 6
        }}>
            <TextField label='Personnummer' />
          </GridItem>

          <GridItem size={{
          xs: 12,
          sm: 6
        }}>
            <Select label='Kön' description='Kan lämnas tomt' placeholder='Välj kön' selectionMode='single' items={ITEMS.map(i => ({
            name: i,
            id: i
          }))}>
              {item => <ListBoxItem {...item}>{item.name}</ListBoxItem>}
            </Select>
          </GridItem>
          <GridItem size={{
          xs: 12,
          sm: 6
        }}>
            <TextField label='Ärendekod' />
          </GridItem>

          <GridItem size='auto'>
            <Button>Sök</Button>
          </GridItem>
          <GridItem size='auto'>
            <Button variant='secondary'>Rensa</Button>
          </GridItem>
        </Grid>
      </div>;
  }
}`,...D.parameters?.docs?.source}}}})))()}k();export{E as SimpleForm,D as TwoColumnForm,O as __namedExportsOrder,T as default};