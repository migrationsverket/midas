import{n as e,r as t}from"./rolldown-runtime-BCiCTKAo.js";import{n,t as r}from"./clsx-DCdnwCma.js";import{n as i,t as ee}from"./createLucideIcon-B8cGKaCi.js";import{n as te,t as a}from"./search-BkC39ptA.js";import{n as o,t as s}from"./Logo-CEqU7lga.js";import{n as c}from"./iframe-mWAHGkru.js";import{n as l,t as ne}from"./dist-Bzrso83u.js";import{n as u,t as d}from"./HeaderAction-D41h_kRs.js";import{i as f,n as re,r as p,t as m}from"./HeaderActions.stories-c5_hCtxR.js";import{n as h,t as g}from"./MobileMenu.stories-CmY-cJzJ.js";var _,v;function y(){return(y=e((()=>{i(),_={name:`globe`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`,key:`13o1zl`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}]]},_.node,v=ee(_)})))()}var b,x,S,C,w;function T(){return(T=e((()=>{b=`_mobile_6rcng_4`,x=`_desktop_6rcng_5`,S=`_mobileLogo_6rcng_21`,C=`_desktopLogo_6rcng_27`,w={mobile:b,desktop:x,mobileLogo:S,desktopLogo:C}})))()}var E,D;function O(){return(O=e((()=>{o(),T(),E=c(),D=({primary:e})=>(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`div`,{className:w.mobile,children:(0,E.jsx)(s,{size:`x-small`,primary:e,padding:!1,className:w.mobileLogo})}),(0,E.jsx)(`div`,{className:w.desktop,children:(0,E.jsx)(s,{size:`small`,primary:e,padding:!1,className:w.desktopLogo})})]}),D.__docgenInfo={description:``,methods:[],displayName:`HeaderLogo`,props:{primary:{required:!1,tsType:{name:`boolean`},description:`Shows the logo in its primary colour, set to false for the monochrome
version

@default true`}}}})))()}var k,A;function j(){return(j=e((()=>{k=`_headerTitle_cw9hi_1`,A={headerTitle:k}})))()}var M,N;function P(){return(P=e((()=>{n(),j(),M=c(),N=({className:e,...t})=>(0,M.jsx)(`span`,{className:r(A.headerTitle,e),...t}),N.__docgenInfo={description:``,methods:[],displayName:`HeaderTitle`}})))()}var F,I;function L(){return(L=e((()=>{F=`_header_1eyli_1`,I={header:F}})))()}var R,z;function B(){return(B=e((()=>{n(),L(),R=c(),z=({className:e,...t})=>(0,R.jsx)(`header`,{className:r(e,I.header),...t}),z.__docgenInfo={description:``,methods:[],displayName:`Header`}})))()}var ie=t({Desktop:()=>q,DesktopVerticalActions:()=>Y,Mobile:()=>J,MobileMenuWithoutActions:()=>Z,MobileVerticalActions:()=>X,__namedExportsOrder:()=>Q,default:()=>K}),V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ne(),y(),te(),re(),h(),B(),u(),f(),O(),P(),V=c(),{Primary:H,Vertical:U}=l(m),{PlacementRight:W,VerticalRight:G}=l(g),K={component:z,title:`Layout/Header`,tags:[`autodocs`],parameters:{layout:`fullscreen`,rootElement:`div`}},q={render:()=>(0,V.jsxs)(z,{children:[(0,V.jsx)(D,{}),(0,V.jsx)(N,{children:`System name`}),(0,V.jsx)(H,{})]})},J={globals:{viewport:{value:`small`}},render:()=>(0,V.jsxs)(z,{children:[(0,V.jsx)(D,{}),(0,V.jsx)(N,{children:`System name`}),(0,V.jsx)(H,{}),(0,V.jsx)(W,{})]})},Y={render:()=>(0,V.jsxs)(z,{children:[(0,V.jsx)(D,{}),(0,V.jsx)(N,{children:`System name`}),(0,V.jsx)(U,{})]})},X={globals:{viewport:{value:`smallest`}},render:()=>(0,V.jsxs)(z,{children:[(0,V.jsx)(D,{}),(0,V.jsxs)(p,{orientation:`vertical`,children:[(0,V.jsx)(d,{icon:(0,V.jsx)(a,{size:20}),children:`Sök`}),(0,V.jsx)(d,{icon:(0,V.jsx)(v,{size:20}),children:`Språk`})]}),(0,V.jsx)(G,{})]})},Z={globals:{viewport:{value:`small`}},render:()=>(0,V.jsxs)(z,{children:[(0,V.jsx)(D,{}),(0,V.jsx)(N,{children:`System name`}),(0,V.jsx)(W,{})]})},Q=[`Desktop`,`Mobile`,`DesktopVerticalActions`,`MobileVerticalActions`,`MobileMenuWithoutActions`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <Header>
      <HeaderLogo />
      <HeaderTitle>System name</HeaderTitle>
      <PrimaryHeaderActions />
    </Header>
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'small'
    }
  },
  render: () => <Header>
      <HeaderLogo />
      <HeaderTitle>System name</HeaderTitle>
      <PrimaryHeaderActions />
      <MobileMenuPlacementRight />
    </Header>
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <Header>
      <HeaderLogo />
      <HeaderTitle>System name</HeaderTitle>
      <VerticalHeaderActions />
    </Header>
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'smallest'
    }
  },
  render: () => <Header>
      <HeaderLogo />
      <HeaderActions orientation='vertical'>
        <HeaderAction icon={<Search size={20} />}>Sök</HeaderAction>
        <HeaderAction icon={<Globe size={20} />}>Språk</HeaderAction>
      </HeaderActions>
      <VerticalMobileMenuRight />
    </Header>
}`,...X.parameters?.docs?.source},description:{story:`Vertical actions keep their labels on small screens, so only a few short ones fit`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'small'
    }
  },
  render: () => <Header>
      <HeaderLogo />
      <HeaderTitle>System name</HeaderTitle>
      <MobileMenuPlacementRight />
    </Header>
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,ie as t};