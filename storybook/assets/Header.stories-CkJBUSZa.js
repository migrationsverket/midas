import{n as e,r as t}from"./rolldown-runtime-CRPlNszT.js";import{n}from"./iframe-BwiPlglq.js";import{n as r,t as i}from"./clsx-BqACmAP7.js";import{n as a,t as ee}from"./createLucideIcon-BHs48-zD.js";import{n as te,t as o}from"./search-CqM1uuDA.js";import{n as s,t as c}from"./Logo-C2HOHO2O.js";import{n as l,t as ne}from"./dist-atjSMWwi.js";import{n as u,t as d}from"./HeaderAction-Bli7SUZN.js";import{i as f,n as p,r as m,t as h}from"./HeaderActions.stories-DIJvdgdc.js";import{n as g,t as re}from"./MobileMenu.stories-BvQ8g537.js";var _,v;function y(){return(y=e((()=>{a(),(_={name:`globe`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`,key:`13o1zl`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}]]}).node,v=ee(_)})))()}var b,x,S,C,w;function T(){return(T=e((()=>{b=`_mobile_6rcng_4`,x=`_desktop_6rcng_5`,S=`_mobileLogo_6rcng_21`,C=`_desktopLogo_6rcng_27`,w={mobile:b,desktop:x,mobileLogo:S,desktopLogo:C}})))()}var E,D;function O(){return(O=e((()=>{s(),T(),E=n(),D=({primary:e})=>E.jsxs(E.Fragment,{children:[E.jsx(`div`,{className:w.mobile,children:E.jsx(c,{size:`x-small`,primary:e,padding:!1,className:w.mobileLogo})}),E.jsx(`div`,{className:w.desktop,children:E.jsx(c,{size:`small`,primary:e,padding:!1,className:w.desktopLogo})})]}),D.__docgenInfo={description:``,methods:[],displayName:`HeaderLogo`,props:{primary:{required:!1,tsType:{name:`boolean`},description:`Shows the logo in its primary colour, set to false for the monochrome
version

@default true`}}}})))()}var k,A;function j(){return(j=e((()=>{k=`_headerTitle_cw9hi_1`,A={headerTitle:k}})))()}var M,N;function P(){return(P=e((()=>{r(),j(),M=n(),N=({className:e,...t})=>M.jsx(`span`,{className:i(A.headerTitle,e),...t}),N.__docgenInfo={description:``,methods:[],displayName:`HeaderTitle`}})))()}var F,I;function L(){return(L=e((()=>{F=`_header_1eyli_1`,I={header:F}})))()}var R,z;function B(){return(B=e((()=>{r(),L(),R=n(),z=({className:e,...t})=>R.jsx(`header`,{className:i(e,I.header),...t}),z.__docgenInfo={description:``,methods:[],displayName:`Header`}})))()}var ie=t({Desktop:()=>q,DesktopVerticalActions:()=>Y,Mobile:()=>J,MobileMenuWithoutActions:()=>Z,MobileVerticalActions:()=>X,__namedExportsOrder:()=>Q,default:()=>K}),V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ne(),y(),te(),p(),g(),B(),u(),f(),O(),P(),V=n(),{Primary:H,Vertical:U}=l(h),{Primary:W,Vertical:G}=l(re),K={component:z,title:`Layout/Header`,tags:[`autodocs`],parameters:{layout:`fullscreen`,rootElement:`div`}},q={render:()=>V.jsxs(z,{children:[V.jsx(D,{}),V.jsx(N,{children:`System name`}),V.jsx(H,{})]})},J={globals:{viewport:{value:`small`}},render:()=>V.jsxs(z,{children:[V.jsx(D,{}),V.jsx(N,{children:`System name`}),V.jsx(H,{}),V.jsx(W,{})]})},Y={render:()=>V.jsxs(z,{children:[V.jsx(D,{}),V.jsx(N,{children:`System name`}),V.jsx(U,{})]})},X={globals:{viewport:{value:`smallest`}},render:()=>V.jsxs(z,{children:[V.jsx(D,{}),V.jsxs(m,{orientation:`vertical`,children:[V.jsx(d,{icon:V.jsx(o,{size:20}),children:`Sök`}),V.jsx(d,{icon:V.jsx(v,{size:20}),children:`Språk`})]}),V.jsx(G,{})]})},Z={globals:{viewport:{value:`small`}},render:()=>V.jsxs(z,{children:[V.jsx(D,{}),V.jsx(N,{children:`System name`}),V.jsx(W,{})]})},Q=[`Desktop`,`Mobile`,`DesktopVerticalActions`,`MobileVerticalActions`,`MobileMenuWithoutActions`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
      <PrimaryMobileMenu />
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
      <VerticalMobileMenu />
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
      <PrimaryMobileMenu />
    </Header>
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as n,ie as t};