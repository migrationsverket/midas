import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{d as r,u as i}from"./Collection-C5kyZgvv.js";import{i as a,s as o}from"./ListBox-CPHxcm9Q.js";import{n as s,t as c}from"./ComboBox-Di9uitZj.js";import{n as l,t as u}from"./clsx-CRLSYZsH.js";import{i as ee,r as te}from"./Button-Cr9hHbMS.js";import{n as ne,t as re}from"./useLocalizedStringFormatter-qZeKEvRi.js";import{a as ie,n as ae,o as oe,t as d}from"./ListBoxItem-DSmvQlMi.js";import{i as se,n as ce,r as le,t as ue}from"./ListBoxHeader-B7B9QONw.js";import{d as f,n as p,o as de,u as m}from"./iframe-Dy1j2g3F.js";import{n as fe,t as h}from"./childrenSource-Hmbgjm9e.js";function pe(e,t){let{cursor:n,getKey:r}=e;return{setSelectedKeys(e){t(t=>({...t,selectedKeys:e}))},addKeysToSelection(e){t(t=>t.selectedKeys===`all`?t:e===`all`?{...t,selectedKeys:`all`}:{...t,selectedKeys:new Set([...t.selectedKeys,...e])})},removeKeysFromSelection(e){t(t=>{if(e===`all`)return{...t,selectedKeys:new Set};let n=t.selectedKeys===`all`?new Set(t.items.map(r)):new Set(t.selectedKeys);for(let t of e)n.delete(t);return{...t,selectedKeys:n}})},setFilterText(e){t(t=>({...t,filterText:e}))},insert(e,...n){t(t=>g(t,e,...n))},insertBefore(e,...n){t(t=>{let i=t.items.findIndex(t=>r?.(t)===e);if(i===-1){if(t.items.length===0)i=0;else return t}return g(t,i,...n)})},insertAfter(e,...n){t(t=>{let i=t.items.findIndex(t=>r?.(t)===e);if(i===-1){if(t.items.length===0)i=0;else return t}return g(t,i+1,...n)})},prepend(...e){t(t=>g(t,0,...e))},append(...e){t(t=>g(t,t.items.length,...e))},remove(...e){t(t=>{let i=new Set(e),a=t.items.filter(e=>!i.has(r(e))),o=`all`;if(t.selectedKeys!==`all`){o=new Set(t.selectedKeys);for(let t of e)o.delete(t)}return n==null&&a.length===0&&(o=new Set),{...t,items:a,selectedKeys:o}})},removeSelectedItems(){t(e=>{if(e.selectedKeys===`all`)return{...e,items:[],selectedKeys:new Set};let t=e.selectedKeys,n=e.items.filter(e=>!t.has(r(e)));return{...e,items:n,selectedKeys:new Set}})},move(e,n){t(t=>{let i=t.items.findIndex(t=>r(t)===e);if(i===-1)return t;let a=t.items.slice(),[o]=a.splice(i,1);return a.splice(n,0,o),{...t,items:a}})},moveBefore(e,n){t(t=>{let i=t.items.findIndex(t=>r(t)===e);return i===-1?t:_(t,(Array.isArray(n)?n:[...n]).map(e=>t.items.findIndex(t=>r(t)===e)).sort((e,t)=>e-t),i)})},moveAfter(e,n){t(t=>{let i=t.items.findIndex(t=>r(t)===e);return i===-1?t:_(t,(Array.isArray(n)?n:[...n]).map(e=>t.items.findIndex(t=>r(t)===e)).sort((e,t)=>e-t),i+1)})},update(e,n){t(t=>{let i=t.items.findIndex(t=>r(t)===e);if(i===-1)return t;let a;return a=typeof n==`function`?n(t.items[i]):n,{...t,items:[...t.items.slice(0,i),a,...t.items.slice(i+1)]}})}}}function g(e,t,...n){return{...e,items:[...e.items.slice(0,t),...n,...e.items.slice(t)]}}function _(e,t,n){n-=t.filter(e=>e<n).length;let r=t.map(e=>({from:e,to:n++}));for(let e=0;e<r.length;e++){let t=r[e].from;for(let n=e;n<r.length;n++)r[n].from>t&&r[n].from--}for(let e=0;e<r.length;e++){let t=r[e];for(let n=r.length-1;n>e;n--){let e=r[n];e.from<t.to?t.to++:e.from++}}let i=e.items.slice();for(let e of r){let[t]=i.splice(e.from,1);i.splice(e.to,0,t)}return{...e,items:i}}function v(){return(v=e((()=>{n()})))()}function me(e,t){let n;switch(e.state){case`idle`:case`error`:switch(t.type){case`loading`:case`loadingMore`:case`sorting`:case`filtering`:return{...e,filterText:t.filterText??e.filterText,state:t.type,items:t.type===`loading`?[]:e.items,sortDescriptor:t.sortDescriptor??e.sortDescriptor,abortController:t.abortController};case`update`:return{...e,...t.updater?.(e)};case`success`:case`error`:return e;default:throw Error(`Invalid action "${t.type}" in state "${e.state}"`)}case`loading`:case`sorting`:case`filtering`:switch(t.type){case`success`:return t.abortController===e.abortController?(n=t.selectedKeys??e.selectedKeys,{...e,filterText:t.filterText??e.filterText,state:`idle`,items:[...t.items??[]],selectedKeys:n===`all`?`all`:new Set(n),sortDescriptor:t.sortDescriptor??e.sortDescriptor,abortController:void 0,cursor:t.cursor}):e;case`error`:return t.abortController===e.abortController?{...e,state:`error`,error:t.error,abortController:void 0}:e;case`loading`:case`loadingMore`:case`sorting`:case`filtering`:return e.abortController?.abort(`aborting current load and starting new one`),{...e,filterText:t.filterText??e.filterText,state:t.type,items:t.type===`loading`?[]:e.items,abortController:t.abortController};case`update`:return{...e,...t.updater?.(e)};default:throw Error(`Invalid action "${t.type}" in state "${e.state}"`)}case`loadingMore`:switch(t.type){case`success`:return n=e.selectedKeys===`all`||t.selectedKeys===`all`?`all`:new Set([...e.selectedKeys,...t.selectedKeys??[]]),{...e,state:`idle`,items:[...e.items,...t.items??[]],selectedKeys:n,sortDescriptor:t.sortDescriptor??e.sortDescriptor,abortController:void 0,cursor:t.cursor};case`error`:return t.abortController===e.abortController?{...e,state:`error`,error:t.error}:e;case`loading`:case`sorting`:case`filtering`:return e.abortController?.abort(),{...e,filterText:t.filterText??e.filterText,state:t.type,items:t.type===`loading`?[]:e.items,abortController:t.abortController};case`loadingMore`:return t.abortController?.abort(),e;case`update`:return{...e,...t.updater?.(e)};default:throw Error(`Invalid action "${t.type}" in state "${e.state}"`)}default:throw Error(`Invalid state "${e.state}"`)}}function y(e){let{load:t,sort:n,initialSelectedKeys:r,initialSortDescriptor:i,getKey:a=e=>e.id||e.key,initialFilterText:o=``}=e,[s,c]=(0,b.useReducer)(me,{state:`idle`,error:void 0,items:[],selectedKeys:r===`all`?`all`:new Set(r),sortDescriptor:i,filterText:o}),l=async(e,n)=>{let r=new AbortController;try{c({...e,abortController:r});let i=e.filterText??s.filterText,a=await n({items:s.items.slice(),selectedKeys:s.selectedKeys,sortDescriptor:e.sortDescriptor??s.sortDescriptor,signal:r.signal,cursor:e.type===`loadingMore`?s.cursor:void 0,filterText:i,loadingState:s.state}),o=a.filterText??i;c({type:`success`,...a,abortController:r}),o&&o!==i&&!r.signal.aborted&&l({type:`filtering`,filterText:o},t)}catch(e){c({type:`error`,error:e,abortController:r})}},u=(0,b.useRef)(!1);return(0,b.useEffect)(()=>{u.current||=(l({type:`loading`},t),!0)},[]),{items:s.items,selectedKeys:s.selectedKeys,sortDescriptor:s.sortDescriptor,isLoading:s.state===`loading`||s.state===`loadingMore`||s.state===`sorting`||s.state===`filtering`,loadingState:s.state,error:s.error,filterText:s.filterText,getItem(e){return s.items.find(t=>a(t)===e)},reload(){l({type:`loading`},t)},loadMore(){s.state!==`loading`&&s.state!==`loadingMore`&&s.state!==`filtering`&&s.cursor!=null&&l({type:`loadingMore`},t)},sort(e){l({type:`sorting`,sortDescriptor:e},n||t)},...pe({...e,getKey:a,cursor:s.cursor},e=>{c({type:`update`,updater:e})}),setFilterText(e){l({type:`filtering`,filterText:e},t)}}}var b;function x(){return(x=e((()=>{v(),b=n()})))()}var S,C,he;function ge(){return(ge=e((()=>{S={"loading...":`Loading...`},C={"loading...":`Laddar...`},he={en:S,sv:C}})))()}var w,T;function E(){return(E=e((()=>{n(),l(),o(),ee(),re(),ge(),oe(),w=p(),T=({className:e,children:t,isLoading:n,...r})=>{let i=ne(he);return(0,w.jsx)(a,{className:u(ie.listBoxLoadMoreItem,e),isLoading:n,...r,children:t||(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(te,{small:!0}),(0,w.jsx)(`span`,{"aria-hidden":!0,children:i.format(`loading...`)})]})})},T.__docgenInfo={description:``,methods:[],displayName:`ListBoxLoadMoreItem`}})))()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,_e;function ve(){return(ve=e((()=>{de(),D=t(n(),1),x(),r(),s(),fe(),ce(),ae(),E(),se(),O=p(),k=h(`ComboBox`,`{section => (
  <ListBoxSection id={section.name}>
    <ListBoxHeader>{section.name}</ListBoxHeader>
    <Collection items={section.children}>
      {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
    </Collection>
  </ListBoxSection>
)}`),A={component:c,title:`Components/ComboBox`,tags:[`autodocs`],parameters:h(`ComboBox`,`{item => <ListBoxItem>{item.name}</ListBoxItem>}`),args:{children:e=>(0,O.jsx)(d,{children:e.name}),className:`test`,description:`Description`,errorMessage:`Fel!`,errorPosition:`top`,defaultItems:m,label:`Välj en frukt`,placeholder:`Välj eller sök frukt`,size:`large`}},j={},M={args:{isInvalid:!0}},N={args:{size:`medium`,isInvalid:!0}},P={args:{isDisabled:!0},parameters:{a11y:{context:`body`,config:{rules:[{id:`color-contrast`,enabled:!1}]},options:{rules:{"color-contrast":{enabled:!1}}}}}},F={args:{isReadOnly:!0,defaultSelectedKey:m[0].id}},I={parameters:k,args:{className:`test`,defaultItems:f,children:e=>(0,O.jsxs)(le,{id:e.name,children:[(0,O.jsx)(ue,{children:e.name}),(0,O.jsx)(i,{items:e.children,children:e=>(0,O.jsx)(d,{id:e.id,children:e.name})})]})}},L={args:{selectionMode:`multiple`}},R={args:{...L.args,description:`Ananas och Kiwi är förvalda`,defaultValue:[`ananas`,`kiwi`]}},z={args:{...L.args,description:`Ananas och Kiwi är förvalda, skrivskyddad`,defaultValue:[`ananas`,`kiwi`],isReadOnly:!0}},B={args:{...L.args,description:`Alla alternativ är valda`,defaultValue:m.map(({id:e})=>e)}},V={parameters:k,args:{selectionMode:`multiple`,defaultItems:f,children:I.args?.children}},H={tags:[`!autodocs`,`!snapshot`],parameters:k,args:{...I.args,listBoxProps:{virtualized:!1},children:I.args?.children}},U={args:{label:`Star Wars Character Lookup`,placeholder:`Välj eller sök karaktär`,description:`Anropar ett externt API`,allowsEmptyCollection:!0,defaultItems:void 0},render:e=>{let t=y({async load({signal:e,cursor:t,filterText:n}){t&&=t.replace(/^http:\/\//i,`https://`);let{results:r,next:i}=await(await fetch(t||`https://swapi.py4e.com/api/people/?search=${n}`,{signal:e})).json();return{items:r,cursor:i}}});return(0,O.jsxs)(c,{...e,inputValue:t.filterText,onInputChange:t.setFilterText,defaultFilter:()=>!0,children:[(0,O.jsx)(i,{items:t.items,children:e=>(0,O.jsx)(d,{id:e.name?.toString(),children:e.name})}),t.isLoading&&(0,O.jsx)(T,{isLoading:t.isLoading})]})}},W=[{id:`1280`,name:`Malmö`},{id:`1281`,name:`Lund`},{id:`1283`,name:`Helsingborg`},{id:`1480`,name:`Göteborg`}],G=e=>W.filter(t=>[t.id,t.name].some(t=>t.toLowerCase().includes(e.toLowerCase()))),K={tags:[`!snapshot`],args:{label:`Kommun`,description:`Sök på namn eller kommunkod`,placeholder:void 0,errorMessage:void 0,defaultItems:void 0},render:e=>{let[t,n]=D.useState(``);return(0,O.jsx)(c,{...e,inputValue:t,onInputChange:n,items:G(t),children:e=>(0,O.jsx)(d,{children:e.name})})}},q={args:{...U.args},render:e=>{let t=y({async load({signal:e,cursor:t,filterText:n}){t&&=t.replace(/^http:\/\//i,`https://`);let{results:r,next:i}=await(await fetch(t||`https://swapi.py4e.com/api/people/?search=${n}`,{signal:e})).json();return{items:r,cursor:i}}});return(0,O.jsxs)(c,{...e,inputValue:t.filterText,onInputChange:t.setFilterText,defaultFilter:()=>!0,children:[(0,O.jsx)(i,{items:t.items,children:e=>(0,O.jsx)(d,{id:e.name?.toString(),children:e.name})}),(0,O.jsx)(T,{isLoading:t.loadingState===`loadingMore`,onLoadMore:t.loadMore})]})}},J={args:{popover:{children:`An assistive text that helps the user understand the field better.`,"aria-label":`Mer information`}}},Y={tags:[`!dev`,`!autodocs`],render:e=>{let[t,n]=D.useState(25),r=[...Array(t).keys()].map(e=>({name:e.toString(),id:e}));return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`label`,{children:[`Adjust load`,(0,O.jsx)(`input`,{type:`number`,step:25,value:t,onChange:e=>n(parseInt(e.target.value))})]}),(0,O.jsx)(c,{...e,children:r.map(({name:e,id:t})=>(0,O.jsx)(d,{children:e},t))})]})}},X={args:{"aria-label":`test`,isRequired:!0},tags:[`!dev`,`!autodocs`,`!snapshot`],decorators:e=>(0,O.jsxs)(`form`,{children:[(0,O.jsx)(e,{}),(0,O.jsx)(`button`,{type:`submit`,children:`Submit`})]})},Z={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{"aria-label":`test`,selectionMode:`multiple`,isRequired:!0,defaultValue:[`ananas`,`kiwi`]},decorators:e=>(0,O.jsxs)(`form`,{onSubmit:e=>e.preventDefault(),children:[(0,O.jsx)(e,{}),(0,O.jsx)(`button`,{type:`submit`,children:`Submit`})]})},Q={...j,tags:[`!dev`,`!autodocs`,`!snapshot`],args:{label:`Land`,placeholder:`Sök eller välj land`,description:`Börja skriva för att söka`}},$={decorators:[e=>(0,O.jsx)(`div`,{style:{display:`flex`},children:(0,O.jsx)(e,{})})]},_e=[`Primary`,`Invalid`,`MediumSizeInvalid`,`Disabled`,`ReadOnly`,`Sectioned`,`Multiple`,`MultipleDefaultValue`,`MultipleReadOnly`,`MultipleAllSelected`,`MultipleWithSections`,`NotVirtualized`,`AsynchronousLoadingWithEmptyMessage`,`ServerSideFiltering`,`InfiniteScroll`,`WithHelpPopover`,`PerformanceTest`,`Required`,`MultipleRequired`,`Preview`,`InFlexRow`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    isInvalid: true
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'medium',
    isInvalid: true
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    isReadOnly: true,
    defaultSelectedKey: options[0].id
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'multiple'
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    ...Multiple.args,
    description: 'Ananas och Kiwi är förvalda',
    defaultValue: ['ananas', 'kiwi']
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    ...Multiple.args,
    description: 'Ananas och Kiwi är förvalda, skrivskyddad',
    defaultValue: ['ananas', 'kiwi'],
    isReadOnly: true
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    ...Multiple.args,
    description: 'Alla alternativ är valda',
    defaultValue: options.map(({
      id
    }) => id)
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  parameters: sectionsSource,
  args: {
    selectionMode: 'multiple',
    defaultItems: optionsWithSections,
    children: Sectioned.args?.children
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', '!snapshot'],
  parameters: sectionsSource,
  args: {
    ...Sectioned.args,
    listBoxProps: {
      virtualized: false
    },
    children: Sectioned.args?.children
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
    return <ComboBox {...args} inputValue={list.filterText} onInputChange={list.setFilterText} defaultFilter={() => true}>
        <Collection items={list.items}>
          {item => <ListBoxItem id={item.name?.toString()}>{item.name}</ListBoxItem>}
        </Collection>
        {list.isLoading && <ListBoxLoadMoreItem isLoading={list.isLoading} />}
      </ComboBox>;
  }
}`,...U.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source},description:{story:`The server has already filtered the items, and \`items\` are never
filtered by the ComboBox. Search for "128" to find items whose label
doesn't contain the search text`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
    return <ComboBox {...args} inputValue={list.filterText} onInputChange={list.setFilterText} defaultFilter={() => true}>
        <Collection items={list.items}>
          {item => <ListBoxItem id={item.name?.toString()}>{item.name}</ListBoxItem>}
        </Collection>
        <ListBoxLoadMoreItem isLoading={list.loadingState === 'loadingMore'} onLoadMore={list.loadMore} />
      </ComboBox>;
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    popover: {
      children: 'An assistive text that helps the user understand the field better.',
      'aria-label': 'Mer information'
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'test',
    isRequired: true
  },
  tags: ['!dev', '!autodocs', '!snapshot'],
  decorators: Component => <form>
      <Component />
      <button type='submit'>Submit</button>
    </form>
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  ...Primary,
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    label: 'Land',
    placeholder: 'Sök eller välj land',
    description: 'Börja skriva för att söka'
  }
}`,...Q.parameters?.docs?.source},description:{story:`Shown on the components index in the docs, hidden from Storybook`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    display: 'flex'
  }}>
        <Story />
      </div>]
}`,...$.parameters?.docs?.source},description:{story:`Fills the width in a container that sizes to its content, like a row of
filters, the same way as the other fields`,...$.parameters?.docs?.description}}}})))()}ve();export{U as AsynchronousLoadingWithEmptyMessage,P as Disabled,$ as InFlexRow,q as InfiniteScroll,M as Invalid,N as MediumSizeInvalid,L as Multiple,B as MultipleAllSelected,R as MultipleDefaultValue,z as MultipleReadOnly,Z as MultipleRequired,V as MultipleWithSections,H as NotVirtualized,Y as PerformanceTest,Q as Preview,j as Primary,F as ReadOnly,X as Required,I as Sectioned,K as ServerSideFiltering,J as WithHelpPopover,_e as __namedExportsOrder,A as default};