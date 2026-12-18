import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{l as n,ln as r,m as i,n as a,p as o}from"./iframe-C5MUq2Xr.js";import{$ as s,et as c}from"./useLoadMoreSentinel-CVFIvUBf.js";import{i as l,s as u}from"./ListBox-BZ5H3NTx.js";import{n as ee,t as d}from"./ComboBox-DW_NOsC4.js";import{n as te,r as ne}from"./useListData-Dm00Q01C.js";import{n as re,t as ie}from"./clsx-CDLecUkv.js";import{i as ae,r as oe}from"./Button-CX8e2wYr.js";import{n as se,t as ce}from"./useLocalizedStringFormatter-DPNFWjOE.js";import{n as le,t as f}from"./Text-Cm4Gk2gA.js";import{a as ue,n as de,o as et,t as p}from"./ListBoxItem-CqTtL6Nx.js";import{i as tt,n as nt,r as rt,t as it}from"./ListBoxHeader-C_1KBzuh.js";import{n as at,t as m}from"./childrenSource-BlSRDGZ3.js";function ot(e,t){let n;switch(e.state){case`idle`:case`error`:switch(t.type){case`loading`:case`loadingMore`:case`sorting`:case`filtering`:return{...e,filterText:t.filterText??e.filterText,state:t.type,items:t.type===`loading`?[]:e.items,sortDescriptor:t.sortDescriptor??e.sortDescriptor,abortController:t.abortController};case`update`:return{...e,...t.updater?.(e)};case`success`:case`error`:return e;default:throw Error(`Invalid action "${t.type}" in state "${e.state}"`)}case`loading`:case`sorting`:case`filtering`:switch(t.type){case`success`:return t.abortController===e.abortController?(n=t.selectedKeys??e.selectedKeys,{...e,filterText:t.filterText??e.filterText,state:`idle`,items:[...t.items??[]],selectedKeys:n===`all`?`all`:new Set(n),sortDescriptor:t.sortDescriptor??e.sortDescriptor,abortController:void 0,cursor:t.cursor}):e;case`error`:return t.abortController===e.abortController?{...e,state:`error`,error:t.error,abortController:void 0}:e;case`loading`:case`loadingMore`:case`sorting`:case`filtering`:return e.abortController?.abort(`aborting current load and starting new one`),{...e,filterText:t.filterText??e.filterText,state:t.type,items:t.type===`loading`?[]:e.items,abortController:t.abortController};case`update`:return{...e,...t.updater?.(e)};default:throw Error(`Invalid action "${t.type}" in state "${e.state}"`)}case`loadingMore`:switch(t.type){case`success`:return n=e.selectedKeys===`all`||t.selectedKeys===`all`?`all`:new Set([...e.selectedKeys,...t.selectedKeys??[]]),{...e,state:`idle`,items:[...e.items,...t.items??[]],selectedKeys:n,sortDescriptor:t.sortDescriptor??e.sortDescriptor,abortController:void 0,cursor:t.cursor};case`error`:return t.abortController===e.abortController?{...e,state:`error`,error:t.error}:e;case`loading`:case`sorting`:case`filtering`:return e.abortController?.abort(),{...e,filterText:t.filterText??e.filterText,state:t.type,items:t.type===`loading`?[]:e.items,abortController:t.abortController};case`loadingMore`:return t.abortController?.abort(),e;case`update`:return{...e,...t.updater?.(e)};default:throw Error(`Invalid action "${t.type}" in state "${e.state}"`)}default:throw Error(`Invalid state "${e.state}"`)}}function h(e){let{load:t,sort:n,initialSelectedKeys:r,initialSortDescriptor:i,getKey:a=e=>e.id||e.key,initialFilterText:o=``}=e,[s,c]=g.useReducer(ot,{state:`idle`,error:void 0,items:[],selectedKeys:r===`all`?`all`:new Set(r),sortDescriptor:i,filterText:o}),l=async(e,n)=>{let r=new AbortController;try{c({...e,abortController:r});let i=e.filterText??s.filterText,a=await n({items:s.items.slice(),selectedKeys:s.selectedKeys,sortDescriptor:e.sortDescriptor??s.sortDescriptor,signal:r.signal,cursor:e.type===`loadingMore`?s.cursor:void 0,filterText:i,loadingState:s.state}),o=a.filterText??i;c({type:`success`,...a,abortController:r}),o&&o!==i&&!r.signal.aborted&&l({type:`filtering`,filterText:o},t)}catch(e){c({type:`error`,error:e,abortController:r})}},u=g.useRef(!1);return g.useEffect(()=>{u.current||=(l({type:`loading`},t),!0)},[]),{items:s.items,selectedKeys:s.selectedKeys,sortDescriptor:s.sortDescriptor,isLoading:s.state===`loading`||s.state===`loadingMore`||s.state===`sorting`||s.state===`filtering`,loadingState:s.state,error:s.error,filterText:s.filterText,getItem(e){return s.items.find(t=>a(t)===e)},reload(){l({type:`loading`},t)},loadMore(){s.state!==`loading`&&s.state!==`loadingMore`&&s.state!==`filtering`&&s.cursor!=null&&l({type:`loadingMore`},t)},sort(e){l({type:`sorting`,sortDescriptor:e},n||t)},...te({...e,getKey:a,cursor:s.cursor},e=>{c({type:`update`,updater:e})}),setFilterText(e){l({type:`filtering`,filterText:e},t)}}}var g;function _(){return(_=e((()=>{ne(),g=r()})))()}var v,y,b;function x(){return(x=e((()=>{v={"loading...":`Loading...`},y={"loading...":`Laddar...`},b={en:v,sv:y}})))()}var S,C;function w(){return(w=e((()=>{r(),re(),u(),ae(),ce(),x(),et(),S=a(),C=({className:e,children:t,isLoading:n,...r})=>{let i=se(b);return S.jsx(l,{className:ie(ue.listBoxLoadMoreItem,e),isLoading:n,...r,children:t||S.jsxs(S.Fragment,{children:[S.jsx(oe,{small:!0}),S.jsx(`span`,{"aria-hidden":!0,children:i.format(`loading...`)})]})})},C.__docgenInfo={description:``,methods:[],displayName:`ListBoxLoadMoreItem`}})))()}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,st;function $(){return($=e((()=>{n(),T=t(r(),1),_(),c(),ee(),at(),le(),nt(),de(),w(),tt(),E=a(),D=m(`ComboBox`,`{section => (
  <ListBoxSection id={section.name}>
    <ListBoxHeader>{section.name}</ListBoxHeader>
    <Collection items={section.children}>
      {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
    </Collection>
  </ListBoxSection>
)}`),O={component:d,title:`Components/ComboBox`,tags:[`autodocs`],parameters:m(`ComboBox`,`{item => <ListBoxItem>{item.name}</ListBoxItem>}`),args:{children:e=>E.jsx(p,{children:e.name}),className:`test`,description:`Description`,errorMessage:`Fel!`,errorPosition:`top`,defaultItems:o,label:`Välj en frukt`,placeholder:`Välj eller sök frukt`,size:`large`}},k={},A={args:{defaultItems:void 0,children:E.jsxs(E.Fragment,{children:[E.jsxs(p,{id:`apple`,children:[E.jsx(f,{slot:`label`,children:`Äpple`}),E.jsx(f,{slot:`description`,children:`Sött och krispigt`})]}),E.jsxs(p,{id:`lemon`,children:[E.jsx(f,{slot:`label`,children:`Citron`}),E.jsx(f,{slot:`description`,children:`Surt och saftigt`})]}),E.jsxs(p,{id:`durian`,isDisabled:!0,children:[E.jsx(f,{slot:`label`,children:`Durian`}),E.jsx(f,{slot:`description`,children:`Slut i lager`})]})]})}},j={args:{isInvalid:!0}},M={args:{size:`medium`,isInvalid:!0}},N={args:{isDisabled:!0},parameters:{a11y:{context:`body`,config:{rules:[{id:`color-contrast`,enabled:!1}]},options:{rules:{"color-contrast":{enabled:!1}}}}}},P={args:{isReadOnly:!0,defaultSelectedKey:o[0].id}},F={parameters:D,args:{className:`test`,defaultItems:i,children:e=>E.jsxs(rt,{id:e.name,children:[E.jsx(it,{children:e.name}),E.jsx(s,{items:e.children,children:e=>E.jsx(p,{id:e.id,children:e.name})})]})}},I={args:{selectionMode:`multiple`}},L={args:{...I.args,description:`Ananas och Kiwi är förvalda`,defaultValue:[`ananas`,`kiwi`]}},R={args:{...I.args,description:`Ananas och Kiwi är förvalda, skrivskyddad`,defaultValue:[`ananas`,`kiwi`],isReadOnly:!0}},z={args:{...I.args,description:`Alla alternativ är valda`,defaultValue:o.map(({id:e})=>e)}},B={parameters:D,args:{selectionMode:`multiple`,defaultItems:i,children:F.args?.children}},V={tags:[`!autodocs`,`!snapshot`],parameters:D,args:{...F.args,listBoxProps:{virtualized:!1},children:F.args?.children}},H={args:{label:`Star Wars Character Lookup`,placeholder:`Välj eller sök karaktär`,description:`Anropar ett externt API`,allowsEmptyCollection:!0,defaultItems:void 0},render:e=>{let t=h({async load({signal:e,cursor:t,filterText:n}){t&&=t.replace(/^http:\/\//i,`https://`);let{results:r,next:i}=await(await fetch(t||`https://swapi.py4e.com/api/people/?search=${n}`,{signal:e})).json();return{items:r,cursor:i}}});return E.jsxs(d,{...e,inputValue:t.filterText,onInputChange:t.setFilterText,items:t.items,children:[E.jsx(s,{items:t.items,children:e=>E.jsx(p,{id:e.name?.toString(),children:e.name})}),t.isLoading&&E.jsx(C,{isLoading:t.isLoading})]})}},U=[{id:`1280`,name:`Malmö`},{id:`1281`,name:`Lund`},{id:`1283`,name:`Helsingborg`},{id:`1480`,name:`Göteborg`}],W=e=>U.filter(t=>[t.id,t.name].some(t=>t.toLowerCase().includes(e.toLowerCase()))),G={tags:[`!snapshot`],args:{label:`Kommun`,description:`Sök på namn eller kommunkod`,placeholder:void 0,errorMessage:void 0,defaultItems:void 0},render:e=>{let[t,n]=T.useState(``);return E.jsx(d,{...e,inputValue:t,onInputChange:n,items:W(t),children:e=>E.jsx(p,{children:e.name})})}},K={args:{...H.args},render:e=>{let t=h({async load({signal:e,cursor:t,filterText:n}){t&&=t.replace(/^http:\/\//i,`https://`);let{results:r,next:i}=await(await fetch(t||`https://swapi.py4e.com/api/people/?search=${n}`,{signal:e})).json();return{items:r,cursor:i}}});return E.jsxs(d,{...e,inputValue:t.filterText,onInputChange:t.setFilterText,items:t.items,children:[E.jsx(s,{items:t.items,children:e=>E.jsx(p,{id:e.name?.toString(),children:e.name})}),E.jsx(C,{isLoading:t.loadingState===`loadingMore`,onLoadMore:t.loadMore})]})}},q={args:{popover:{children:`An assistive text that helps the user understand the field better.`,"aria-label":`Mer information`}}},J={tags:[`!dev`,`!autodocs`],render:e=>{let[t,n]=T.useState(25),r=[...Array(t).keys()].map(e=>({name:e.toString(),id:e}));return E.jsxs(E.Fragment,{children:[E.jsxs(`label`,{children:[`Adjust load`,E.jsx(`input`,{type:`number`,step:25,value:t,onChange:e=>n(parseInt(e.target.value))})]}),E.jsx(d,{...e,children:r.map(({name:e,id:t})=>E.jsx(p,{children:e},t))})]})}},Y={args:{"aria-label":`test`,isRequired:!0},tags:[`!dev`,`!autodocs`,`!snapshot`],decorators:e=>E.jsxs(`form`,{children:[E.jsx(e,{}),E.jsx(`button`,{type:`submit`,children:`Submit`})]})},X={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{"aria-label":`test`,selectionMode:`multiple`,isRequired:!0,defaultValue:[`ananas`,`kiwi`]},decorators:e=>E.jsxs(`form`,{onSubmit:e=>e.preventDefault(),children:[E.jsx(e,{}),E.jsx(`button`,{type:`submit`,children:`Submit`})]})},Z={...k,tags:[`!dev`,`!autodocs`,`!snapshot`],args:{label:`Land`,placeholder:`Sök eller välj land`,description:`Börja skriva för att söka`}},Q={decorators:[e=>E.jsx(`div`,{style:{display:`flex`},children:E.jsx(e,{})})]},st=[`Primary`,`TextSlots`,`Invalid`,`MediumSizeInvalid`,`Disabled`,`ReadOnly`,`Sectioned`,`Multiple`,`MultipleDefaultValue`,`MultipleReadOnly`,`MultipleAllSelected`,`MultipleWithSections`,`NotVirtualized`,`AsynchronousLoadingWithEmptyMessage`,`ServerSideFiltering`,`InfiniteScroll`,`WithHelpPopover`,`PerformanceTest`,`Required`,`MultipleRequired`,`Preview`,`InFlexRow`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    defaultItems: undefined,
    children: <>
        <ListBoxItem id='apple'>
          <Text slot='label'>Äpple</Text>
          <Text slot='description'>Sött och krispigt</Text>
        </ListBoxItem>
        <ListBoxItem id='lemon'>
          <Text slot='label'>Citron</Text>
          <Text slot='description'>Surt och saftigt</Text>
        </ListBoxItem>
        <ListBoxItem id='durian' isDisabled>
          <Text slot='label'>Durian</Text>
          <Text slot='description'>Slut i lager</Text>
        </ListBoxItem>
      </>
  }
}`,...A.parameters?.docs?.source},description:{story:"Use `<Text slot='label'>` and `<Text slot='description'>` to add a\ndescription to an option. The label is used as the option's `textValue`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    isInvalid: true
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'medium',
    isInvalid: true
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    isReadOnly: true,
    defaultSelectedKey: options[0].id
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  parameters: sectionsSource,
  args: {
    className: 'test',
    defaultItems: optionsWithSections,
    children: section => <ListBoxSection id={section.name}>
        <ListBoxHeader>{section.name}</ListBoxHeader>
        <Collection items={section.children}>
          {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
        </Collection>
      </ListBoxSection>
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'multiple'
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    ...Multiple.args,
    description: 'Ananas och Kiwi är förvalda',
    defaultValue: ['ananas', 'kiwi']
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    ...Multiple.args,
    description: 'Ananas och Kiwi är förvalda, skrivskyddad',
    defaultValue: ['ananas', 'kiwi'],
    isReadOnly: true
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    ...Multiple.args,
    description: 'Alla alternativ är valda',
    defaultValue: options.map(({
      id
    }) => id)
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  parameters: sectionsSource,
  args: {
    selectionMode: 'multiple',
    defaultItems: optionsWithSections,
    children: Sectioned.args?.children
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', '!snapshot'],
  parameters: sectionsSource,
  args: {
    ...Sectioned.args,
    listBoxProps: {
      virtualized: false
    },
    children: Sectioned.args?.children
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Star Wars Character Lookup',
    placeholder: 'Välj eller sök karaktär',
    description: 'Anropar ett externt API',
    allowsEmptyCollection: true,
    defaultItems: undefined
  },
  render: args => {
    const list = useAsyncList<Item>({
      async load({
        signal,
        cursor,
        filterText
      }) {
        if (cursor) {
          cursor = cursor.replace(/^http:\\/\\//i, 'https://');
        }
        const res = await fetch(cursor || \`https://swapi.py4e.com/api/people/?search=\${filterText}\`, {
          signal
        });
        const {
          results,
          next
        } = await res.json();
        return {
          items: results,
          cursor: next
        };
      }
    });
    return <ComboBox {...args} inputValue={list.filterText} onInputChange={list.setFilterText} items={list.items}>
        <Collection items={list.items}>
          {item => <ListBoxItem id={item.name?.toString()}>{item.name}</ListBoxItem>}
        </Collection>
        {list.isLoading && <ListBoxLoadMoreItem isLoading={list.isLoading} />}
      </ComboBox>;
  }
}`,...H.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  tags: ['!snapshot'],
  args: {
    label: 'Kommun',
    description: 'Sök på namn eller kommunkod',
    placeholder: undefined,
    errorMessage: undefined,
    defaultItems: undefined
  },
  render: args => {
    const [inputValue, setInputValue] = React.useState('');
    return <ComboBox {...args} inputValue={inputValue} onInputChange={setInputValue} items={searchMunicipalities(inputValue)}>
        {municipality => <ListBoxItem>{municipality.name}</ListBoxItem>}
      </ComboBox>;
  }
}`,...G.parameters?.docs?.source},description:{story:`The server has already filtered the items, and \`items\` are never
filtered by the ComboBox. Search for "128" to find items whose label
doesn't contain the search text`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    ...AsynchronousLoadingWithEmptyMessage.args
  },
  render: args => {
    const list = useAsyncList<Item>({
      async load({
        signal,
        cursor,
        filterText
      }) {
        if (cursor) {
          cursor = cursor.replace(/^http:\\/\\//i, 'https://');
        }
        const res = await fetch(cursor || \`https://swapi.py4e.com/api/people/?search=\${filterText}\`, {
          signal
        });
        const {
          results,
          next
        } = await res.json();
        return {
          items: results,
          cursor: next
        };
      }
    });
    return <ComboBox {...args} inputValue={list.filterText} onInputChange={list.setFilterText} items={list.items}>
        <Collection items={list.items}>
          {item => <ListBoxItem id={item.name?.toString()}>{item.name}</ListBoxItem>}
        </Collection>
        <ListBoxLoadMoreItem isLoading={list.loadingState === 'loadingMore'} onLoadMore={list.loadMore} />
      </ComboBox>;
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    popover: {
      children: 'An assistive text that helps the user understand the field better.',
      'aria-label': 'Mer information'
    }
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs'],
  render: args => {
    const [numberOfItems, setNumberOfItems] = React.useState(25);
    const items = [...Array(numberOfItems).keys()].map(n => ({
      name: n.toString(),
      id: n
    }));
    return <>
        <label>
          Adjust load
          <input type='number' step={25} value={numberOfItems} onChange={e => setNumberOfItems(parseInt(e.target.value))} />
        </label>
        <ComboBox {...args}>
          {items.map(({
          name,
          id
        }) => <ListBoxItem key={id}>{name}</ListBoxItem>)}
        </ComboBox>
      </>;
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'test',
    isRequired: true
  },
  tags: ['!dev', '!autodocs', '!snapshot'],
  decorators: Component => <form>
      <Component />
      <button type='submit'>Submit</button>
    </form>
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    'aria-label': 'test',
    selectionMode: 'multiple',
    isRequired: true,
    defaultValue: ['ananas', 'kiwi']
  },
  decorators: Component => <form onSubmit={e => e.preventDefault()}>
      <Component />
      <button type='submit'>Submit</button>
    </form>
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  ...Primary,
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    label: 'Land',
    placeholder: 'Sök eller välj land',
    description: 'Börja skriva för att söka'
  }
}`,...Z.parameters?.docs?.source},description:{story:`Shown on the components index in the docs, hidden from Storybook`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    display: 'flex'
  }}>
        <Story />
      </div>]
}`,...Q.parameters?.docs?.source},description:{story:`Fills the width in a container that sizes to its content, like a row of
filters, the same way as the other fields`,...Q.parameters?.docs?.description}}}})))()}$();export{H as AsynchronousLoadingWithEmptyMessage,N as Disabled,Q as InFlexRow,K as InfiniteScroll,j as Invalid,M as MediumSizeInvalid,I as Multiple,z as MultipleAllSelected,L as MultipleDefaultValue,R as MultipleReadOnly,X as MultipleRequired,B as MultipleWithSections,V as NotVirtualized,J as PerformanceTest,Z as Preview,k as Primary,P as ReadOnly,Y as Required,F as Sectioned,G as ServerSideFiltering,A as TextSlots,q as WithHelpPopover,st as __namedExportsOrder,O as default};