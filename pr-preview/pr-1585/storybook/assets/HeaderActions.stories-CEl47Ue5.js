import{n as e,r as t}from"./rolldown-runtime-CRPlNszT.js";import{n}from"./iframe-C5MUq2Xr.js";import{n as r,t as i}from"./clsx-BqACmAP7.js";import{n as a,t as o}from"./bell-BSQl3Tjt.js";import{n as s,t as c}from"./settings-yxzja1cX.js";import{n as l,t as u}from"./user-DAQEKeYC.js";import{i as d,n as f,r as p,t as m}from"./HeaderAction-BvJh4QNU.js";var h,g;function _(){return(_=e((()=>{h=`_headerActions_1h4v2_1`,g={headerActions:h}})))()}var v,y;function b(){return(b=e((()=>{r(),d(),_(),v=n(),y=({children:e,className:t,orientation:n=`horizontal`})=>v.jsx(`div`,{className:i(g.headerActions,t),children:v.jsx(p.Provider,{value:{orientation:n},children:e})}),y.__docgenInfo={description:``,methods:[],displayName:`HeaderActions`,props:{children:{required:!1,tsType:{name:`ReactNode`},description:``},className:{required:!1,tsType:{name:`string`},description:``},orientation:{required:!1,tsType:{name:`union`,raw:`'horizontal' | 'vertical'`,elements:[{name:`literal`,value:`'horizontal'`},{name:`literal`,value:`'vertical'`}]},description:`Places each action's label next to its icon, or below it. On small
screens horizontal actions show only their icons, while vertical actions
keep their labels

@default 'horizontal'`,defaultValue:{value:`'horizontal'`,computed:!1}}}}})))()}var x=t({Primary:()=>w,Vertical:()=>T,__namedExportsOrder:()=>E,default:()=>C}),S,C,w,T,E;function D(){return(D=e((()=>{a(),s(),l(),b(),f(),S=n(),C={component:y,title:`Layout/Header/HeaderActions`,tags:[`!autodocs`,`!dev`],parameters:{layout:`fullscreen`}},w={render:e=>S.jsxs(y,{...e,children:[S.jsx(m,{icon:S.jsx(o,{size:20}),children:`Notiser`}),S.jsx(m,{icon:S.jsx(c,{size:20}),children:`Inställningar`}),S.jsx(m,{icon:S.jsx(u,{size:20}),children:`Min profil`})]})},T={args:{orientation:`vertical`},render:w.render},E=[`Primary`,`Vertical`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <HeaderActions {...args}>
      <HeaderAction icon={<Bell size={20} />}>Notiser</HeaderAction>
      <HeaderAction icon={<Settings size={20} />}>Inställningar</HeaderAction>
      <HeaderAction icon={<User size={20} />}>Min profil</HeaderAction>
    </HeaderActions>
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  },
  render: Primary.render
}`,...T.parameters?.docs?.source}}}})))()}export{b as i,D as n,y as r,x as t};