import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{d as r,u as i}from"./Collection-C5kyZgvv.js";import{i as a,s as o}from"./ListBox-D_Z-0CKM.js";import{n as s,t as c}from"./ComboBox-BHipcAZI.js";import{n as l,t as u}from"./clsx-CRLSYZsH.js";import{i as ee,r as te}from"./Button-BLm_Lwx1.js";import{n as d,t as f}from"./useLocalizedStringFormatter-Bol10DnW.js";import{a as p,n as ne,o as re,t as m}from"./ListBoxItem-xcKQONJs.js";import{i as ie,n as ae,r as h,t as g}from"./ListBoxHeader-UnD9DKat.js";import{d as oe,n as _,o as se,u as ce}from"./iframe-D0Cx2fAa.js";function le(e,t){let{cursor:n,getKey:r}=e;return{setSelectedKeys(e){t(t=>({...t,selectedKeys:e}))},addKeysToSelection(e){t(t=>t.selectedKeys===`all`?t:e===`all`?{...t,selectedKeys:`all`}:{...t,selectedKeys:new Set([...t.selectedKeys,...e])})},removeKeysFromSelection(e){t(t=>{if(e===`all`)return{...t,selectedKeys:new Set};let n=t.selectedKeys===`all`?new Set(t.items.map(r)):new Set(t.selectedKeys);for(let t of e)n.delete(t);return{...t,selectedKeys:n}})},setFilterText(e){t(t=>({...t,filterText:e}))},insert(e,...n){t(t=>v(t,e,...n))},insertBefore(e,...n){t(t=>{let i=t.items.findIndex(t=>r?.(t)===e);if(i===-1){if(t.items.length===0)i=0;else return t}return v(t,i,...n)})},insertAfter(e,...n){t(t=>{let i=t.items.findIndex(t=>r?.(t)===e);if(i===-1){if(t.items.length===0)i=0;else return t}return v(t,i+1,...n)})},prepend(...e){t(t=>v(t,0,...e))},append(...e){t(t=>v(t,t.items.length,...e))},remove(...e){t(t=>{let i=new Set(e),a=t.items.filter(e=>!i.has(r(e))),o=`all`;if(t.selectedKeys!==`all`){o=new Set(t.selectedKeys);for(let t of e)o.delete(t)}return n==null&&a.length===0&&(o=new Set),{...t,items:a,selectedKeys:o}})},removeSelectedItems(){t(e=>{if(e.selectedKeys===`all`)return{...e,items:[],selectedKeys:new Set};let t=e.selectedKeys,n=e.items.filter(e=>!t.has(r(e)));return{...e,items:n,selectedKeys:new Set}})},move(e,n){t(t=>{let i=t.items.findIndex(t=>r(t)===e);if(i===-1)return t;let a=t.items.slice(),[o]=a.splice(i,1);return a.splice(n,0,o),{...t,items:a}})},moveBefore(e,n){t(t=>{let i=t.items.findIndex(t=>r(t)===e);return i===-1?t:y(t,(Array.isArray(n)?n:[...n]).map(e=>t.items.findIndex(t=>r(t)===e)).sort((e,t)=>e-t),i)})},moveAfter(e,n){t(t=>{let i=t.items.findIndex(t=>r(t)===e);return i===-1?t:y(t,(Array.isArray(n)?n:[...n]).map(e=>t.items.findIndex(t=>r(t)===e)).sort((e,t)=>e-t),i+1)})},update(e,n){t(t=>{let i=t.items.findIndex(t=>r(t)===e);if(i===-1)return t;let a;return a=typeof n==`function`?n(t.items[i]):n,{...t,items:[...t.items.slice(0,i),a,...t.items.slice(i+1)]}})}}}function v(e,t,...n){return{...e,items:[...e.items.slice(0,t),...n,...e.items.slice(t)]}}function y(e,t,n){n-=t.filter(e=>e<n).length;let r=t.map(e=>({from:e,to:n++}));for(let e=0;e<r.length;e++){let t=r[e].from;for(let n=e;n<r.length;n++)r[n].from>t&&r[n].from--}for(let e=0;e<r.length;e++){let t=r[e];for(let n=r.length-1;n>e;n--){let e=r[n];e.from<t.to?t.to++:e.from++}}let i=e.items.slice();for(let e of r){let[t]=i.splice(e.from,1);i.splice(e.to,0,t)}return{...e,items:i}}function b(){return(b=e((()=>{n()})))()}function ue(e,t){let n;switch(e.state){case`idle`:case`error`:switch(t.type){case`loading`:case`loadingMore`:case`sorting`:case`filtering`:return{...e,filterText:t.filterText??e.filterText,state:t.type,items:t.type===`loading`?[]:e.items,sortDescriptor:t.sortDescriptor??e.sortDescriptor,abortController:t.abortController};case`update`:return{...e,...t.updater?.(e)};case`success`:case`error`:return e;default:throw Error(`Invalid action "${t.type}" in state "${e.state}"`)}case`loading`:case`sorting`:case`filtering`:switch(t.type){case`success`:return t.abortController===e.abortController?(n=t.selectedKeys??e.selectedKeys,{...e,filterText:t.filterText??e.filterText,state:`idle`,items:[...t.items??[]],selectedKeys:n===`all`?`all`:new Set(n),sortDescriptor:t.sortDescriptor??e.sortDescriptor,abortController:void 0,cursor:t.cursor}):e;case`error`:return t.abortController===e.abortController?{...e,state:`error`,error:t.error,abortController:void 0}:e;case`loading`:case`loadingMore`:case`sorting`:case`filtering`:return e.abortController?.abort(`aborting current load and starting new one`),{...e,filterText:t.filterText??e.filterText,state:t.type,items:t.type===`loading`?[]:e.items,abortController:t.abortController};case`update`:return{...e,...t.updater?.(e)};default:throw Error(`Invalid action "${t.type}" in state "${e.state}"`)}case`loadingMore`:switch(t.type){case`success`:return n=e.selectedKeys===`all`||t.selectedKeys===`all`?`all`:new Set([...e.selectedKeys,...t.selectedKeys??[]]),{...e,state:`idle`,items:[...e.items,...t.items??[]],selectedKeys:n,sortDescriptor:t.sortDescriptor??e.sortDescriptor,abortController:void 0,cursor:t.cursor};case`error`:return t.abortController===e.abortController?{...e,state:`error`,error:t.error}:e;case`loading`:case`sorting`:case`filtering`:return e.abortController?.abort(),{...e,filterText:t.filterText??e.filterText,state:t.type,items:t.type===`loading`?[]:e.items,abortController:t.abortController};case`loadingMore`:return t.abortController?.abort(),e;case`update`:return{...e,...t.updater?.(e)};default:throw Error(`Invalid action "${t.type}" in state "${e.state}"`)}default:throw Error(`Invalid state "${e.state}"`)}}function x(e){let{load:t,sort:n,initialSelectedKeys:r,initialSortDescriptor:i,getKey:a=e=>e.id||e.key,initialFilterText:o=``}=e,[s,c]=(0,S.useReducer)(ue,{state:`idle`,error:void 0,items:[],selectedKeys:r===`all`?`all`:new Set(r),sortDescriptor:i,filterText:o}),l=async(e,n)=>{let r=new AbortController;try{c({...e,abortController:r});let i=e.filterText??s.filterText,a=await n({items:s.items.slice(),selectedKeys:s.selectedKeys,sortDescriptor:e.sortDescriptor??s.sortDescriptor,signal:r.signal,cursor:e.type===`loadingMore`?s.cursor:void 0,filterText:i,loadingState:s.state}),o=a.filterText??i;c({type:`success`,...a,abortController:r}),o&&o!==i&&!r.signal.aborted&&l({type:`filtering`,filterText:o},t)}catch(e){c({type:`error`,error:e,abortController:r})}},u=(0,S.useRef)(!1);return(0,S.useEffect)(()=>{u.current||=(l({type:`loading`},t),!0)},[]),{items:s.items,selectedKeys:s.selectedKeys,sortDescriptor:s.sortDescriptor,isLoading:s.state===`loading`||s.state===`loadingMore`||s.state===`sorting`||s.state===`filtering`,loadingState:s.state,error:s.error,filterText:s.filterText,getItem(e){return s.items.find(t=>a(t)===e)},reload(){l({type:`loading`},t)},loadMore(){s.state!==`loading`&&s.state!==`loadingMore`&&s.state!==`filtering`&&s.cursor!=null&&l({type:`loadingMore`},t)},sort(e){l({type:`sorting`,sortDescriptor:e},n||t)},...le({...e,getKey:a,cursor:s.cursor},e=>{c({type:`update`,updater:e})}),setFilterText(e){l({type:`filtering`,filterText:e},t)}}}var S;function C(){return(C=e((()=>{b(),S=n()})))()}var w,T,E;function D(){return(D=e((()=>{w={"loading...":`Loading...`},T={"loading...":`Laddar...`},E={en:w,sv:T}})))()}var O,k;function A(){return(A=e((()=>{n(),l(),o(),ee(),f(),D(),re(),O=_(),k=({className:e,children:t,isLoading:n,...r})=>{let i=d(E);return(0,O.jsx)(a,{className:u(p.listBoxLoadMoreItem,e),isLoading:n,...r,children:t||(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(te,{small:!0}),(0,O.jsx)(`span`,{"aria-hidden":!0,children:i.format(`loading...`)})]})})},k.__docgenInfo={description:``,methods:[],displayName:`ListBoxLoadMoreItem`}})))()}var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{se(),j=t(n(),1),C(),r(),s(),ae(),ne(),A(),ie(),M=_(),N={component:c,title:`Components/ComboBox`,tags:[`autodocs`],args:{label:`Etikett`,placeholder:`Placeholder`,description:`Beskrivning`,errorMessage:`Fel!`,errorPosition:`top`,size:`large`},argTypes:{placeholder:{control:`text`}},render:e=>(0,M.jsxs)(c,{...e,children:[(0,M.jsx)(m,{id:`apple`,children:`Apple`}),(0,M.jsx)(m,{id:`lemon`,children:`Lemon`})]})},P={args:{placeholder:`Välj eller sök frukt`,label:`Välj en frukt`,description:`Description`,className:`test`},render:e=>(0,M.jsx)(c,{"data-testid":`test`,defaultItems:ce,...e,children:e=>(0,M.jsx)(m,{children:e.name})})},F={args:{isInvalid:!0}},I={tags:[`!dev`,`!autodocs`,`!snapshot`]},L={args:{size:`medium`,isInvalid:!0}},R={args:{isDisabled:!0},parameters:{a11y:{context:`body`,config:{rules:[{id:`color-contrast`,enabled:!1}]},options:{rules:{"color-contrast":{enabled:!1}}}}}},z={args:{isReadOnly:!0,defaultSelectedKey:`lemon`}},B={args:{"aria-label":`test`,isRequired:!0},tags:[`!dev`,`!autodocs`,`!snapshot`],render:e=>(0,M.jsxs)(`form`,{children:[(0,M.jsx)(c,{...e,children:(0,M.jsx)(m,{children:`Hej`})}),(0,M.jsx)(`button`,{type:`submit`,children:`Submit`})]})},V={args:{placeholder:`Välj eller sök frukt`,label:`Välj en frukt`,description:`Description`,className:`test`,defaultItems:oe},render:e=>(0,M.jsx)(c,{...e,children:e=>(0,M.jsxs)(h,{id:e.name,children:[(0,M.jsx)(g,{children:e.name}),(0,M.jsx)(i,{items:e.children,children:e=>(0,M.jsx)(m,{id:e.id,children:e.name})})]})})},H={tags:[`!autodocs`,`!snapshot`],args:{...V.args,listBoxProps:{virtualized:!1}},render:e=>(0,M.jsx)(c,{...e,children:e=>(0,M.jsxs)(h,{id:e.name,children:[(0,M.jsx)(g,{children:e.name}),(0,M.jsx)(i,{items:e.children,children:e=>(0,M.jsx)(m,{id:e.id,children:e.name})})]})})},U={tags:[`!dev`,`!autodocs`],render:e=>{let[t,n]=j.useState(25),r=[...Array(t).keys()].map(e=>({name:e.toString(),id:e}));return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(`label`,{children:[`Adjust load`,(0,M.jsx)(`input`,{type:`number`,step:25,value:t,onChange:e=>n(parseInt(e.target.value))})]}),(0,M.jsx)(c,{...e,children:r.map(({name:e,id:t})=>(0,M.jsx)(m,{children:e},t))})]})}},W={args:{label:`Star Wars Character Lookup`,placeholder:`Välj eller sök karaktär`,description:`Anropar ett externt API`,allowsEmptyCollection:!0},render:e=>{let t=x({async load({signal:e,cursor:t,filterText:n}){t&&=t.replace(/^http:\/\//i,`https://`);let{results:r,next:i}=await(await fetch(t||`https://swapi.py4e.com/api/people/?search=${n}`,{signal:e})).json();return{items:r,cursor:i}}});return(0,M.jsxs)(c,{...e,inputValue:t.filterText,onInputChange:t.setFilterText,defaultFilter:()=>!0,children:[(0,M.jsx)(i,{items:t.items,children:e=>(0,M.jsx)(m,{id:e.name?.toString(),children:e.name})}),t.isLoading&&(0,M.jsx)(k,{isLoading:t.isLoading})]})}},G=[{id:`1280`,name:`Malmö`},{id:`1281`,name:`Lund`},{id:`1283`,name:`Helsingborg`},{id:`1480`,name:`Göteborg`}],K=e=>G.filter(t=>[t.id,t.name].some(t=>t.toLowerCase().includes(e.toLowerCase()))),q={tags:[`!snapshot`],args:{label:`Kommun`,description:`Sök på namn eller kommunkod`,placeholder:void 0,errorMessage:void 0},render:e=>{let[t,n]=j.useState(``);return(0,M.jsx)(c,{...e,inputValue:t,onInputChange:n,items:K(t),children:e=>(0,M.jsx)(m,{children:e.name})})}},J={args:{...W.args},render:e=>{let t=x({async load({signal:e,cursor:t,filterText:n}){t&&=t.replace(/^http:\/\//i,`https://`);let{results:r,next:i}=await(await fetch(t||`https://swapi.py4e.com/api/people/?search=${n}`,{signal:e})).json();return{items:r,cursor:i}}});return(0,M.jsxs)(c,{...e,inputValue:t.filterText,onInputChange:t.setFilterText,defaultFilter:()=>!0,children:[(0,M.jsx)(i,{items:t.items,children:e=>(0,M.jsx)(m,{id:e.name?.toString(),children:e.name})}),(0,M.jsx)(k,{isLoading:t.loadingState===`loadingMore`,onLoadMore:t.loadMore})]})}},Y={args:{popover:{children:`An assistive text that helps the user understand the field better.`,"aria-label":`Mer information`}}},X={...P,tags:[`!dev`,`!autodocs`,`!snapshot`],args:{label:`Land`,placeholder:`Sök eller välj land`,description:`Börja skriva för att söka`}},Z={decorators:[e=>(0,M.jsx)(`div`,{style:{display:`flex`},children:(0,M.jsx)(e,{})})]},Q=[`Primary`,`Invalid`,`DS1253`,`MediumSizeInvalid`,`Disabled`,`ReadOnly`,`Required`,`Sectioned`,`NotVirtualized`,`PerformanceTest`,`AsynchronousLoadingWithEmptyMessage`,`ServerSideFiltering`,`InfiniteScroll`,`WithHelpPopover`,`Preview`,`InFlexRow`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Välj eller sök frukt',
    label: 'Välj en frukt',
    description: 'Description',
    className: 'test'
  },
  render: args => <ComboBox data-testid='test' defaultItems={options} {...args}>
      {item => <ListBoxItem>{item.name}</ListBoxItem>}
    </ComboBox>
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    isInvalid: true
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!snapshot']
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'medium',
    isInvalid: true
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    isReadOnly: true,
    defaultSelectedKey: 'lemon'
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'test',
    isRequired: true
  },
  tags: ['!dev', '!autodocs', '!snapshot'],
  render: args => <form>
      <ComboBox {...args}>
        <ListBoxItem>Hej</ListBoxItem>
      </ComboBox>
      <button type='submit'>Submit</button>
    </form>
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Välj eller sök frukt',
    label: 'Välj en frukt',
    description: 'Description',
    className: 'test',
    defaultItems: optionsWithSections
  },
  render: args => <ComboBox {...args}>
      {section => <ListBoxSection id={section.name}>
          <ListBoxHeader>{section.name}</ListBoxHeader>
          <Collection items={section.children}>
            {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
          </Collection>
        </ListBoxSection>}
    </ComboBox>
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', '!snapshot'],
  args: {
    ...Sectioned.args,
    listBoxProps: {
      virtualized: false
    }
  },
  render: args => <ComboBox {...args}>
      {section => <ListBoxSection id={section.name}>
          <ListBoxHeader>{section.name}</ListBoxHeader>
          <Collection items={section.children}>
            {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
          </Collection>
        </ListBoxSection>}
    </ComboBox>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Star Wars Character Lookup',
    placeholder: 'Välj eller sök karaktär',
    description: 'Anropar ett externt API',
    allowsEmptyCollection: true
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
}`,...W.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  tags: ['!snapshot'],
  args: {
    label: 'Kommun',
    description: 'Sök på namn eller kommunkod',
    placeholder: undefined,
    errorMessage: undefined
  },
  render: args => {
    const [inputValue, setInputValue] = React.useState('');
    return <ComboBox {...args} inputValue={inputValue} onInputChange={setInputValue} items={searchMunicipalities(inputValue)}>
        {municipality => <ListBoxItem>{municipality.name}</ListBoxItem>}
      </ComboBox>;
  }
}`,...q.parameters?.docs?.source},description:{story:`The server has already filtered the items, and \`items\` are never
filtered by the ComboBox. Search for "128" to find items whose label
doesn't contain the search text`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    popover: {
      children: 'An assistive text that helps the user understand the field better.',
      'aria-label': 'Mer information'
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  ...Primary,
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    label: 'Land',
    placeholder: 'Sök eller välj land',
    description: 'Börja skriva för att söka'
  }
}`,...X.parameters?.docs?.source},description:{story:`Shown on the components index in the docs, hidden from Storybook`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    display: 'flex'
  }}>
        <Story />
      </div>]
}`,...Z.parameters?.docs?.source},description:{story:`Fills the width in a container that sizes to its content, like a row of
filters, the same way as the other fields`,...Z.parameters?.docs?.description}}}})))()}$();export{W as AsynchronousLoadingWithEmptyMessage,I as DS1253,R as Disabled,Z as InFlexRow,J as InfiniteScroll,F as Invalid,L as MediumSizeInvalid,H as NotVirtualized,U as PerformanceTest,X as Preview,P as Primary,z as ReadOnly,B as Required,V as Sectioned,q as ServerSideFiltering,Y as WithHelpPopover,Q as __namedExportsOrder,N as default};