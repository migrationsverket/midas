import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{n as t}from"./iframe-B_LCzC5M.js";import{n,t as r}from"./Sidebar.stories-BRwi43BV.js";import{n as i,t as a}from"./Header.stories-Bp5G8adt.js";import{n as o,t as s}from"./dist-BWGVfKSv.js";import{a as c,c as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./LayoutContent-B5_4-PfN.js";import{n as g,t as _}from"./Navbar.stories-Cntn_Bxs.js";var v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{s(),i(),n(),g(),f(),u(),d(),l(),v=t(),{Desktop:y,Mobile:b}=o(a),{Primary:x}=o(r),{Primary:S}=o(_),C={component:p,title:`Layout/Layout`,tags:[`autodocs`],args:{children:`Content`},parameters:{layout:`fullscreen`,rootElement:`div`}},w={render:e=>v.jsxs(p,{...e,children:[v.jsx(b,{}),v.jsxs(h,{children:[v.jsx(x,{}),v.jsx(c,{children:`Content`}),v.jsx(m,{id:`panel`,defaultOpen:!0,title:`Panel`})]})]})},T={globals:{viewport:{value:`small`}},render:e=>v.jsxs(p,{...e,children:[v.jsx(y,{}),v.jsxs(h,{children:[v.jsx(x,{}),v.jsx(c,{children:`Content`}),v.jsx(m,{id:`panel`,defaultOpen:!0,title:`Panel`})]}),v.jsx(S,{})]})},E={...T,tags:[`!dev`,`!autodocs`,`!snapshot`],args:{style:{height:`540px`}},parameters:{indexPreview:{width:`1280px`}}},D=[`WithMobileMenu`,`WithNavbar`,`Preview`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <Layout {...args}>
      <HeaderWithMobileMenu />
      <LayoutContent>
        <PrimarySidebar />
        <Main>Content</Main>
        <Panel id='panel' defaultOpen title='Panel' />
      </LayoutContent>
    </Layout>
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'small'
    }
  },
  render: args => <Layout {...args}>
      <PrimaryHeader />
      <LayoutContent>
        <PrimarySidebar />
        <Main>Content</Main>
        <Panel id='panel' defaultOpen title='Panel' />
      </LayoutContent>
      <PrimaryNavbar />
    </Layout>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  ...WithNavbar,
  tags: ['!dev', '!autodocs', '!snapshot'],
  // Fills the viewport's height, so it's given a desktop size instead
  args: {
    style: {
      height: '540px'
    }
  },
  parameters: {
    indexPreview: {
      width: '1280px'
    }
  }
}`,...E.parameters?.docs?.source},description:{story:`Shown on the components index in the docs, hidden from Storybook`,...E.parameters?.docs?.description}}}})))()}O();export{E as Preview,w as WithMobileMenu,T as WithNavbar,D as __namedExportsOrder,C as default};