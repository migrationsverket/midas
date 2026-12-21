import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{h as t,l as n,ln as r,n as i}from"./iframe-B_LCzC5M.js";import{a,i as o,n as s,o as c,r as l,s as u,t as d}from"./Table-DKe1XF6J.js";import{n as f,t as p}from"./SearchField-3DP5P5_v.js";var m,h,g,_,v;function y(){return(y=e((()=>{m=r(),n(),f(),u(),h=i(),g={title:`Examples/Search`,tags:[`autodocs`],argTypes:{}},_={args:{},render:function(){let e=[{name:`Frukt`,id:`fruit`,isRowHeader:!0},{name:`Beskrivning`,id:`description`}],[n,r]=m.useState(``),[i]=m.useState(()=>t.map((e,t)=>({id:t+1,fruit:e.name,description:e.description}))),u=i.filter(e=>e.fruit.toLowerCase().includes(n.toLowerCase()));return h.jsxs(`div`,{style:{maxWidth:`400px`,margin:`0 auto`},children:[h.jsx(p,{placeholder:`Sök efter en frukt...`,onSubmit:r,style:{width:`100%`}}),n.length>0&&(u.length===0?h.jsx(`p`,{style:{marginTop:`10px`},children:`Inga träffar`}):h.jsx(`div`,{style:{marginTop:`20px`},children:h.jsxs(o,{"aria-label":`Fruit Table`,style:{width:`100%`},children:[h.jsx(c,{children:e.map(e=>h.jsx(s,{isRowHeader:e.isRowHeader??!1,children:e.name},e.id))}),h.jsx(a,{children:u.map(t=>h.jsx(l,{children:e.map(e=>h.jsx(d,{children:t[e.id]},e.id))},t.id))})]})}))]})}},v=[`SimpleSearch`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {},
  render: function SimpleSearchComponent() {
    const columns: ColumnType[] = [{
      name: 'Frukt',
      id: 'fruit',
      isRowHeader: true
    }, {
      name: 'Beskrivning',
      id: 'description'
    }];
    const [searchTerm, setSearchTerm] = useState('');
    const [mockData] = useState<DataRow[]>(() => fruit.map((item, index) => ({
      id: index + 1,
      fruit: item.name,
      description: item.description
    })));
    const filteredData = mockData.filter(item => item.fruit.toLowerCase().includes(searchTerm.toLowerCase()));
    return <div style={{
      maxWidth: '400px',
      margin: '0 auto'
    }}>
        <SearchField placeholder='Sök efter en frukt...' onSubmit={setSearchTerm} style={{
        width: '100%'
      }} />

        {searchTerm.length > 0 && (filteredData.length === 0 ? <p style={{
        marginTop: '10px'
      }}>Inga träffar</p> : <div style={{
        marginTop: '20px'
      }}>
              <Table aria-label='Fruit Table' style={{
          width: '100%'
        }}>
                <TableHeader>
                  {columns.map(column => <Column key={column.id} isRowHeader={column.isRowHeader ?? false}>
                      {column.name}
                    </Column>)}
                </TableHeader>
                <TableBody>
                  {filteredData.map(item => <Row key={item.id}>
                      {columns.map(column => <Cell key={column.id}>{item[column.id]}</Cell>)}
                    </Row>)}
                </TableBody>
              </Table>
            </div>)}
      </div>;
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as SimpleSearch,v as __namedExportsOrder,g as default};