import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{ln as t,n}from"./iframe-C5MUq2Xr.js";import{n as r,t as i}from"./clsx-BqACmAP7.js";import{n as a,t as o}from"./Button-CX8e2wYr.js";import{n as s,t as c}from"./ellipsis-R_yLQc2F.js";import{a as l,c as u,i as d,n as f,o as p,r as m,s as h,t as g}from"./LayoutContent-CLNeKaSt.js";var _,v,y;function b(){return(b=e((()=>{_=t(),v=e=>null,v.displayName=`usePanels`,y=_.createContext({panels:[],panelVariant:`overlay`,addPanel:()=>{},closePanel:()=>{},removePanel:()=>{},resetPromoting:()=>{}})})))()}var x,S,C;function w(){return(w=e((()=>{x=t(),b(),S=n(),C=({children:e,defaultPanels:t=[],panelBehavior:n=`replace`,panelVariant:r=`overlay`})=>{let[i,a]=x.useState(t.map(e=>({...e,isOpen:!0,defaultOpen:!0})));return S.jsx(y.Provider,{value:{panels:i,panelVariant:r,addPanel:e=>{a(t=>{if(n===`replace`)return[{...e,isOpen:!0}];let r=t.findIndex(t=>t.id===e.id);if(r===-1)return[...t,{...e,isOpen:!0}];if(n===`bring-to-front`){if(r===t.length-1)return t;let n=t[r];return[...t.filter(t=>t.id!==e.id),{...n,isOpen:!0,promoting:!0}]}return n===`pop-to`?t.map((e,t)=>t>r?{...e,isOpen:!1}:e):t})},closePanel:e=>{a(t=>t.map(t=>t.id===e?{...t,isOpen:!1}:t))},removePanel:e=>{a(t=>t.filter(t=>t.id!==e))},resetPromoting:e=>{a(t=>t.map(t=>t.id===e?{...t,promoting:!1}:t))}},children:e})},C.__docgenInfo={description:``,methods:[],displayName:`PanelProvider`,props:{children:{required:!0,tsType:{name:`ReactNode`},description:``},defaultPanels:{required:!1,tsType:{name:`Array`,elements:[{name:`PanelItem`}],raw:`PanelItem[]`},description:`Panels to open on mount.`,defaultValue:{value:`[]`,computed:!1}},panelBehavior:{required:!1,tsType:{name:`union`,raw:`'replace' | 'bring-to-front' | 'pop-to'`,elements:[{name:`literal`,value:`'replace'`},{name:`literal`,value:`'bring-to-front'`},{name:`literal`,value:`'pop-to'`}]},description:"Behaviour when opening a panel that is already open.\n\n- `replace` — Replaces all existing panels. Recommended for most use cases.\n- `bring-to-front` — Panels stack; opening an existing panel moves it to the front.\n- `pop-to` — Opening an existing panel closes all panels above it.\n\nShowing one panel at a time is recommended. `replace` reflects this as the default.\nUse `bring-to-front` or `pop-to` only when multiple simultaneous panels are justified.\n\n@default 'replace'",defaultValue:{value:`'replace'`,computed:!1}},panelVariant:{required:!1,tsType:{name:`union`,raw:`'overlay' | 'push'`,elements:[{name:`literal`,value:`'overlay'`},{name:`literal`,value:`'push'`}]},description:`How the panel is displayed relative to the main content.

- \`overlay\` — Panel overlays the main content without affecting its width.
- \`push\` — Panel pushes the main content aside, reducing its available width.

@default 'overlay'`,defaultValue:{value:`'overlay'`,computed:!1}}}}})))()}var T,E;function D(){return(D=e((()=>{T=t(),b(),E=()=>T.useContext(y)})))()}var O,k;function A(){return(A=e((()=>{O=`_push_1cgpk_1`,k={push:O}})))()}var j,M;function N(){return(N=e((()=>{r(),u(),D(),A(),j=n(),M=({children:e,className:t,...n})=>{let{panels:r,panelVariant:a,closePanel:o,removePanel:s,resetPromoting:c}=E(),l=r.length>0;return j.jsxs(`div`,{className:i(t,a===`push`&&k.push),"data-open":a===`push`&&l?!0:void 0,...n,children:[r.map(({id:e,...t},n,{length:r})=>j.jsx(h,{"aria-hidden":n<r-1||void 0,id:e,onOpenChange:t=>{t||o(e)},onExited:()=>s(e),onPromotionEnd:()=>c(e),...t},e)),e]})},M.__docgenInfo={description:``,methods:[],displayName:`PanelRegion`}})))()}function P(){let{addPanel:e}=E();return L.jsx(l,{children:L.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`,padding:`1rem`},children:[L.jsx(`div`,{style:{display:`flex`,gap:`0.5rem`},children:[{id:`panel-a`,title:`Panel A`},{id:`panel-b`,title:`Panel B`},{id:`panel-c`,title:`Panel C`}].map(t=>L.jsxs(o,{variant:`secondary`,size:`medium`,onPress:()=>e(t),children:[`Open `,t.title]},t.id))}),R]})})}function F(){let{addPanel:e}=E();return L.jsx(l,{style:{padding:`1rem`},children:L.jsxs(`table`,{style:{width:`100%`,borderCollapse:`collapse`,fontSize:`0.875rem`},children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{style:{textAlign:`left`,borderBottom:`1px solid #ccc`},children:[L.jsx(`th`,{style:{padding:`0.5rem`},children:`Name`}),L.jsx(`th`,{style:{padding:`0.5rem`},children:`Status`}),L.jsx(`th`,{style:{padding:`0.5rem`},children:`Date`})]})}),L.jsx(`tbody`,{children:Y.map(t=>L.jsxs(`tr`,{style:{borderBottom:`1px solid #eee`,cursor:`pointer`},onClick:()=>e({id:`detail`,title:t.name,children:L.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.75rem`,fontSize:`0.875rem`},children:[L.jsxs(`div`,{children:[L.jsx(`strong`,{children:`Status:`}),` `,t.status]}),L.jsxs(`div`,{children:[L.jsx(`strong`,{children:`Date:`}),` `,t.date]}),L.jsxs(`div`,{children:[L.jsx(`strong`,{children:`Notes:`}),` `,t.notes]})]})}),children:[L.jsx(`td`,{style:{padding:`0.5rem`},children:t.name}),L.jsx(`td`,{style:{padding:`0.5rem`},children:t.status}),L.jsx(`td`,{style:{padding:`0.5rem`},children:t.date})]},t.id))})]})})}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{I=t(),a(),s(),d(),f(),p(),u(),w(),N(),D(),L=n(),R=[`Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe voluptates mollitia natus beatae libero tenetur accusantium harum rem voluptatum blanditiis.`,`Odit corrupti consequatur nam culpa nesciunt cupiditate autem suscipit. Vel ipsum veritatis quisquam amet rem aperiam error nostrum earum consequuntur.`,`Quidem fugit blanditiis odit corrupti consequatur nam culpa nesciunt. Cupiditate autem suscipit asperiores expedita excepturi hic modi tenetur maxime.`,`Dicta omnis aliquam quas doloremque cumque repellendus iure. Eveniet reprehenderit sapiente quidem culpa nam vel ipsum veritatis quisquam amet.`,`Rem aperiam error nostrum earum consequuntur quidem fugit. Blanditiis odit corrupti consequatur nam culpa nesciunt cupiditate autem suscipit.`].map((e,t)=>L.jsx(`p`,{style:{margin:`0 0 1rem`},children:e},t)),z={component:h,title:`Layout/Panel`,tags:[`autodocs`],parameters:{layout:`fullscreen`,rootElement:`div`},args:{title:`App name`},decorators:[e=>L.jsx(m,{children:L.jsx(g,{children:L.jsx(e,{})})})]},B={args:{defaultOpen:!0}},V={render:e=>{let[t,n]=I.useState(!1);return L.jsxs(L.Fragment,{children:[L.jsxs(l,{style:{display:`flex`,gap:`0.5rem`,padding:`1rem`,alignItems:`flex-start`},children:[L.jsx(o,{onPress:()=>n(!0),children:`Open panel`}),L.jsx(o,{variant:`secondary`,onPress:()=>n(!1),children:`Dismiss panel`})]}),L.jsx(h,{...e,isOpen:t,onOpenChange:n})]})}},H={args:{defaultOpen:!0,actions:L.jsx(o,{variant:`icon`,size:`medium`,"aria-label":`More options`,children:L.jsx(c,{size:20})})}},U={args:{defaultOpen:!0,children:R}},W={decorators:[e=>L.jsx(C,{panelBehavior:`replace`,children:L.jsx(m,{children:L.jsxs(g,{children:[L.jsx(P,{}),L.jsx(M,{})]})})})],render:()=>L.jsx(`span`,{})},G={decorators:[e=>L.jsx(C,{panelBehavior:`bring-to-front`,children:L.jsx(m,{children:L.jsxs(g,{children:[L.jsx(P,{}),L.jsx(M,{})]})})})],render:()=>L.jsx(`span`,{})},K={decorators:[e=>L.jsx(C,{panelBehavior:`pop-to`,children:L.jsx(m,{children:L.jsxs(g,{children:[L.jsx(P,{}),L.jsx(M,{})]})})})],render:()=>L.jsx(`span`,{})},q={decorators:[e=>L.jsx(C,{panelVariant:`overlay`,children:L.jsx(m,{children:L.jsxs(g,{children:[L.jsx(P,{}),L.jsx(M,{})]})})})],render:()=>L.jsx(`span`,{})},J={decorators:[e=>L.jsx(C,{panelVariant:`push`,children:L.jsx(m,{children:L.jsxs(g,{children:[L.jsx(P,{}),L.jsx(M,{})]})})})],render:()=>L.jsx(`span`,{})},Y=[{id:`1`,name:`Application #1042`,status:`Pending`,date:`2026-03-12`,notes:`Awaiting document submission from applicant.`},{id:`2`,name:`Application #1043`,status:`Approved`,date:`2026-03-14`,notes:`All documents verified. Decision letter sent.`},{id:`3`,name:`Application #1044`,status:`Under review`,date:`2026-03-15`,notes:`Assigned to case officer. Background check in progress.`},{id:`4`,name:`Application #1045`,status:`Rejected`,date:`2026-03-18`,notes:`Missing supporting documents. Applicant notified.`}],X={decorators:[e=>L.jsx(C,{panelBehavior:`replace`,panelVariant:`push`,children:L.jsx(m,{children:L.jsxs(g,{children:[L.jsx(F,{}),L.jsx(M,{})]})})})],render:()=>L.jsx(`span`,{})},Z=[`Primary`,`Controlled`,`WithActions`,`WithScrollableContent`,`BehaviorReplace`,`BehaviorBringToFront`,`BehaviorPopTo`,`VariantOverlay`,`VariantPush`,`DetailView`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [isOpen, setIsOpen] = useState(false);
    return <>
        <Main style={{
        display: 'flex',
        gap: '0.5rem',
        padding: '1rem',
        alignItems: 'flex-start'
      }}>
          <Button onPress={() => setIsOpen(true)}>Open panel</Button>
          <Button variant='secondary' onPress={() => setIsOpen(false)}>
            Dismiss panel
          </Button>
        </Main>
        <Panel {...args} isOpen={isOpen} onOpenChange={setIsOpen} />
      </>;
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    actions: <Button variant='icon' size='medium' aria-label='More options'>
        <Ellipsis size={20} />
      </Button>
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    children: loremIpsum
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  decorators: [_Story => <PanelProvider panelBehavior='replace'>
        <Layout>
          <LayoutContent>
            <MultiplePanelControls />
            <PanelRegion />
          </LayoutContent>
        </Layout>
      </PanelProvider>],
  render: () => <span />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  decorators: [_Story => <PanelProvider panelBehavior='bring-to-front'>
        <Layout>
          <LayoutContent>
            <MultiplePanelControls />
            <PanelRegion />
          </LayoutContent>
        </Layout>
      </PanelProvider>],
  render: () => <span />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  decorators: [_Story => <PanelProvider panelBehavior='pop-to'>
        <Layout>
          <LayoutContent>
            <MultiplePanelControls />
            <PanelRegion />
          </LayoutContent>
        </Layout>
      </PanelProvider>],
  render: () => <span />
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  decorators: [_Story => <PanelProvider panelVariant='overlay'>
        <Layout>
          <LayoutContent>
            <MultiplePanelControls />
            <PanelRegion />
          </LayoutContent>
        </Layout>
      </PanelProvider>],
  render: () => <span />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  decorators: [_Story => <PanelProvider panelVariant='push'>
        <Layout>
          <LayoutContent>
            <MultiplePanelControls />
            <PanelRegion />
          </LayoutContent>
        </Layout>
      </PanelProvider>],
  render: () => <span />
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  decorators: [_Story => <PanelProvider panelBehavior='replace' panelVariant='push'>
        <Layout>
          <LayoutContent>
            <DetailViewControls />
            <PanelRegion />
          </LayoutContent>
        </Layout>
      </PanelProvider>],
  render: () => <span />
}`,...X.parameters?.docs?.source}}}})))()}Q();export{G as BehaviorBringToFront,K as BehaviorPopTo,W as BehaviorReplace,V as Controlled,X as DetailView,B as Primary,q as VariantOverlay,J as VariantPush,H as WithActions,U as WithScrollableContent,Z as __namedExportsOrder,z as default};