import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{d as n,u as r}from"./Collection-BTHDL66r.js";import{n as i,t as a}from"./Select-CLalCDse.js";import{n as o,t as s}from"./ListBoxItem-D9NSXbvU.js";import{i as c,n as l,r as u,t as d}from"./ListBoxHeader-Dkf12Ue4.js";import{d as f,n as p,o as m,u as h}from"./iframe-BBZVxdwE.js";import{n as g,t as _}from"./childrenSource-Hmbgjm9e.js";var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{m(),v=t(),n(),i(),l(),o(),c(),g(),y=p(),b={component:a,title:`Components/Select`,tags:[`autodocs`],parameters:_(`Select`,`{item => <ListBoxItem {...item}>{item.name}</ListBoxItem>}`),args:{children:e=>(0,y.jsx)(s,{...e,children:e.name}),description:`Description`,isDisabled:!1,isSelectableAll:!1,label:`Label`,items:h,placeholder:`Select an option`,selectionMode:`single`,showTags:!1,errorPosition:`top`,size:`large`}},x=e=>({...e,args:{...e.args,defaultOpen:!0},decorators:[e=>(0,y.jsx)(`div`,{style:{minHeight:`30rem`},children:(0,y.jsx)(e,{})})]}),S={args:{label:`label`,description:`static`,children:(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(s,{children:`Hello`}),(0,y.jsx)(s,{children:`Goodbye`})]})}},C={},w={args:{description:`Kiwi and ananas are pre-selected`,defaultValue:[`kiwi`,`ananas`],selectionMode:`multiple`}},T={args:{description:void 0,defaultValue:[`kiwi`,`ananas`],selectionMode:`multiple`},decorators:[e=>(0,y.jsx)(`div`,{style:{display:`flex`},children:(0,y.jsx)(e,{})})]},E={args:{selectionMode:`multiple`,description:`All options are selected`,defaultValue:h.map(({id:e})=>e)}},D={parameters:{docs:{description:{story:`Avoid using disabled`}},a11y:{context:`body`,config:{rules:[{id:`color-contrast`,enabled:!1}]},options:{rules:{"color-contrast":{enabled:!1}}}}},args:{isDisabled:!0}},O={args:{description:`Kiwi is disabled`,disabledKeys:[`kiwi`]}},k={args:{isInvalid:!0,errorMessage:`Error msg`}},A={args:{selectionMode:`multiple`,showTags:!0,defaultValue:[`ananas`,`kiwi`]}},j={args:{selectionMode:`multiple`,isSelectableAll:!0}},M={args:{selectionMode:`multiple`,isSelectableAll:!0,disabledKeys:[`Banana`],children:(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)(u,{children:[(0,y.jsx)(d,{children:`Fruit`}),(0,y.jsx)(s,{id:`Apple`,children:`Apple`}),(0,y.jsx)(s,{id:`Banana`,children:`Banana`})]}),(0,y.jsxs)(u,{children:[(0,y.jsx)(d,{children:`Vegetables`}),(0,y.jsx)(s,{id:`Cabbage`,children:`Cabbage`}),(0,y.jsx)(s,{id:`Broccoli`,children:`Broccoli`})]})]})}},N={args:{...M.args,defaultValue:[`Banana`]}},P={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{...C.args,selectionMode:`single`,label:`Ärende`,placeholder:`Välj ärende`},render:e=>{let[t,n]=(0,v.useState)(null);return(0,y.jsx)(a,{...e,value:t,onChange:n,items:[{id:`12`,name:`tolv`},{id:`1`,name:`ett`},{id:`2`,name:`två`}]})}},F={args:{children:(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)(u,{children:[(0,y.jsx)(d,{children:`Fruit`}),(0,y.jsx)(s,{id:`Apple`,children:`Apple`}),(0,y.jsx)(s,{id:`Banana`,children:`Banana`})]}),(0,y.jsxs)(u,{children:[(0,y.jsx)(d,{children:`Vegetables`}),(0,y.jsx)(s,{id:`Cabbage`,children:`Cabbage`}),(0,y.jsx)(s,{id:`Broccoli`,children:`Broccoli`})]})]})}},I={tags:[`!autodocs`,`!snapshot`],args:{...F.args,listBoxProps:{virtualized:!1}}},L={parameters:_(`Select`,`{section => (
  <ListBoxSection id={section.name}>
    <ListBoxHeader>{section.name}</ListBoxHeader>
    <Collection items={section.children}>
      {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
    </Collection>
  </ListBoxSection>
)}`),args:{...C.args,items:f,children:e=>(0,y.jsxs)(u,{id:e.name,children:[(0,y.jsx)(d,{children:e.name}),(0,y.jsx)(r,{items:e.children,children:e=>(0,y.jsx)(s,{id:e.id,children:e.name})})]})}},R={args:{popover:{children:`An assistive text that helps the user understand the field better.`,"aria-label":`Mer information`}}},z={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{selectionMode:`multiple`,isRequired:!0,showTags:!0,errorMessage:`Obligatoriskt fält`,defaultValue:[`ananas`,`kiwi`]},render:e=>(0,y.jsxs)(`form`,{onSubmit:e=>e.preventDefault(),children:[(0,y.jsx)(a,{...e}),(0,y.jsx)(`button`,{type:`submit`,children:`submit`})]})},B={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{selectionMode:`multiple`,isRequired:!0,errorMessage:`Obligatoriskt fält`,defaultValue:[`ananas`,`kiwi`]},render:e=>(0,y.jsxs)(`form`,{onSubmit:e=>e.preventDefault(),children:[(0,y.jsx)(a,{...e}),(0,y.jsx)(`button`,{type:`submit`,children:`submit`})]})},V={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{selectionMode:`multiple`,isSelectableAll:!0,isRequired:!0},render:e=>(0,y.jsxs)(`form`,{onSubmit:e=>{e.preventDefault()},children:[(0,y.jsx)(a,{...e}),(0,y.jsx)(`button`,{type:`submit`,children:`submit`})]})},H={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{selectionMode:`single`,isRequired:!0},render:e=>(0,y.jsxs)(`form`,{onSubmit:e=>{e.preventDefault()},children:[(0,y.jsx)(a,{...e}),(0,y.jsx)(`button`,{type:`submit`,children:`submit`})]})},U={tags:[`!dev`,`!autodocs`],args:{label:`Long words`,description:`just for test`,children:(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(s,{children:`JavaScript­Select­Component`}),(0,y.jsx)(s,{children:`En lång mening utan några långa ord, bara mellanslag`}),(0,y.jsx)(s,{children:`En lång mening med ett jättelångt ord: pneumonoultramicroscopicsilicovolcanoconiosis`}),(0,y.jsx)(s,{children:`In an extraordinary demonstration of interdisciplinary collaboration, the hypermetropolitan university's neurophysiological research consortium unveiled a revolutionary apparatus designed to facilitate intercommunicational synchronization between artificially intelligent entities and biologically conscious organisms. The device, operating through electroencephalographic transmodulation and algorithmic contextualization, promises unprecedented advancements in cognitive enhancement, neuroplastic rehabilitation, and computational linguistics. Such an innovation, while theoretically transformative, also precipitates multifaceted bioethical deliberations concerning technopsychological autonomy and the potential dehumanization of consciousness through overmechanization.`})]})}},W={...x(C),tags:[`!dev`,`!autodocs`]},G={...x(w),tags:[`!dev`,`!autodocs`]},K={...x(O),tags:[`!dev`,`!autodocs`]},q={...x(j),tags:[`!dev`,`!autodocs`]},J={...x(N),tags:[`!dev`,`!autodocs`]},Y={...x(F),tags:[`!dev`,`!autodocs`]},X={...x(U),tags:[`!dev`,`!autodocs`]},Z={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{label:`Språk`,placeholder:`Välj språk`,description:`Du kan ändra det senare`}},Q=`StaticItems.Primary.DefaultValue.MultipleInFlexRow.AllKeysSelected.Disabled.DisabledOption.Invalid.WithTags.SelectAllEnabled.SelectAllEnabledWithSections.SelectAllEnabledWithPreselectedDisabledItem.DS872.StaticSections.NotVirtualized.DynamicSections.WithHelpPopover.RequiredMultipleWithTags.RequiredMultipleWithClearAll.RequiredMultipleSelectAll.RequiredSingleSelect.LongWords.PrimaryOpen.DefaultValueOpen.DisabledOptionOpen.SelectAllEnabledOpen.SelectAllEnabledWithPreselectedDisabledItemOpen.StaticSectionsOpen.LongWordsOpen.Preview`.split(`.`),S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'label',
    description: 'static',
    children: <>
        <ListBoxItem>Hello</ListBoxItem>
        <ListBoxItem>Goodbye</ListBoxItem>
      </>
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    description: 'Kiwi and ananas are pre-selected',
    defaultValue: ['kiwi', 'ananas'],
    selectionMode: 'multiple'
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    description: undefined,
    defaultValue: ['kiwi', 'ananas'],
    selectionMode: 'multiple'
  },
  decorators: [Story => <div style={{
    display: 'flex'
  }}>
        <Story />
      </div>]
}`,...T.parameters?.docs?.source},description:{story:`In a container that sizes to its content, like a row of filters, the
trigger keeps the width of its placeholder when items are selected`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'multiple',
    description: 'All options are selected',
    defaultValue: options.map(({
      id
    }) => id)
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Avoid using disabled'
      }
    },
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
  },
  args: {
    isDisabled: true
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    description: 'Kiwi is disabled',
    disabledKeys: ['kiwi']
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    isInvalid: true,
    errorMessage: 'Error msg'
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'multiple',
    showTags: true,
    defaultValue: ['ananas', 'kiwi']
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'multiple',
    isSelectableAll: true
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'multiple',
    isSelectableAll: true,
    disabledKeys: ['Banana'],
    children: <>
        <ListBoxSection>
          <ListBoxHeader>Fruit</ListBoxHeader>
          <ListBoxItem id='Apple'>Apple</ListBoxItem>
          <ListBoxItem id='Banana'>Banana</ListBoxItem>
        </ListBoxSection>
        <ListBoxSection>
          <ListBoxHeader>Vegetables</ListBoxHeader>
          <ListBoxItem id='Cabbage'>Cabbage</ListBoxItem>
          <ListBoxItem id='Broccoli'>Broccoli</ListBoxItem>
        </ListBoxSection>
      </>
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    ...SelectAllEnabledWithSections.args,
    defaultValue: ['Banana']
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    ...Primary.args,
    selectionMode: 'single',
    label: 'Ärende',
    placeholder: 'Välj ärende'
  },
  render: args => {
    const [selectedKey, setSelectedKey] = useState<Key | null>(null);
    return <Select {...args} value={selectedKey} onChange={setSelectedKey} items={[{
      id: '12',
      name: 'tolv'
    }, {
      id: '1',
      name: 'ett'
    }, {
      id: '2',
      name: 'två'
    }]} />;
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <ListBoxSection>
          <ListBoxHeader>Fruit</ListBoxHeader>
          <ListBoxItem id='Apple'>Apple</ListBoxItem>
          <ListBoxItem id='Banana'>Banana</ListBoxItem>
        </ListBoxSection>
        <ListBoxSection>
          <ListBoxHeader>Vegetables</ListBoxHeader>
          <ListBoxItem id='Cabbage'>Cabbage</ListBoxItem>
          <ListBoxItem id='Broccoli'>Broccoli</ListBoxItem>
        </ListBoxSection>
      </>
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', '!snapshot'],
  args: {
    ...StaticSections.args,
    listBoxProps: {
      virtualized: false
    }
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  parameters: childrenSource('Select', \`{section => (
  <ListBoxSection id={section.name}>
    <ListBoxHeader>{section.name}</ListBoxHeader>
    <Collection items={section.children}>
      {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
    </Collection>
  </ListBoxSection>
)}\`),
  args: {
    ...Primary.args,
    items: optionsWithSections,
    children: section => <ListBoxSection id={section.name}>
        <ListBoxHeader>{section.name}</ListBoxHeader>
        <Collection items={section.children}>
          {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
        </Collection>
      </ListBoxSection>
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    popover: {
      children: 'An assistive text that helps the user understand the field better.',
      'aria-label': 'Mer information'
    }
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    selectionMode: 'multiple',
    isRequired: true,
    showTags: true,
    errorMessage: 'Obligatoriskt fält',
    defaultValue: ['ananas', 'kiwi']
  },
  render: args => <form onSubmit={e => e.preventDefault()}>
      <Select {...args} />
      <button type='submit'>submit</button>
    </form>
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    selectionMode: 'multiple',
    isRequired: true,
    errorMessage: 'Obligatoriskt fält',
    defaultValue: ['ananas', 'kiwi']
  },
  render: args => <form onSubmit={e => e.preventDefault()}>
      <Select {...args} />
      <button type='submit'>submit</button>
    </form>
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    selectionMode: 'multiple',
    isSelectableAll: true,
    isRequired: true
  },
  render: args => <form onSubmit={e => {
    e.preventDefault();
  }}>
      <Select {...args} />
      <button type='submit'>submit</button>
    </form>
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    selectionMode: 'single',
    isRequired: true
  },
  render: args => <form onSubmit={e => {
    e.preventDefault();
  }}>
      <Select {...args} />
      <button type='submit'>submit</button>
    </form>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs'],
  args: {
    label: 'Long words',
    description: 'just for test',
    children: <>
        <ListBoxItem>JavaScript&shy;Select&shy;Component</ListBoxItem>
        <ListBoxItem>
          En lång mening utan några långa ord, bara mellanslag
        </ListBoxItem>
        <ListBoxItem>
          En lång mening med ett jättelångt ord:
          pneumonoultramicroscopicsilicovolcanoconiosis
        </ListBoxItem>
        <ListBoxItem>
          In an extraordinary demonstration of interdisciplinary collaboration,
          the hypermetropolitan university's neurophysiological research
          consortium unveiled a revolutionary apparatus designed to facilitate
          intercommunicational synchronization between artificially intelligent
          entities and biologically conscious organisms. The device, operating
          through electroencephalographic transmodulation and algorithmic
          contextualization, promises unprecedented advancements in cognitive
          enhancement, neuroplastic rehabilitation, and computational
          linguistics. Such an innovation, while theoretically transformative,
          also precipitates multifaceted bioethical deliberations concerning
          technopsychological autonomy and the potential dehumanization of
          consciousness through overmechanization.
        </ListBoxItem>
      </>
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...open(Primary),
  tags: ['!dev', '!autodocs']
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...open(DefaultValue),
  tags: ['!dev', '!autodocs']
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...open(DisabledOption),
  tags: ['!dev', '!autodocs']
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  ...open(SelectAllEnabled),
  tags: ['!dev', '!autodocs']
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  ...open(SelectAllEnabledWithPreselectedDisabledItem),
  tags: ['!dev', '!autodocs']
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  ...open(StaticSections),
  tags: ['!dev', '!autodocs']
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  ...open(LongWords),
  tags: ['!dev', '!autodocs']
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    label: 'Språk',
    placeholder: 'Välj språk',
    description: 'Du kan ändra det senare'
  }
}`,...Z.parameters?.docs?.source},description:{story:`Shown on the components index in the docs, hidden from Storybook`,...Z.parameters?.docs?.description}}}})))()}$();export{E as AllKeysSelected,P as DS872,w as DefaultValue,G as DefaultValueOpen,D as Disabled,O as DisabledOption,K as DisabledOptionOpen,L as DynamicSections,k as Invalid,U as LongWords,X as LongWordsOpen,T as MultipleInFlexRow,I as NotVirtualized,Z as Preview,C as Primary,W as PrimaryOpen,V as RequiredMultipleSelectAll,B as RequiredMultipleWithClearAll,z as RequiredMultipleWithTags,H as RequiredSingleSelect,j as SelectAllEnabled,q as SelectAllEnabledOpen,N as SelectAllEnabledWithPreselectedDisabledItem,J as SelectAllEnabledWithPreselectedDisabledItemOpen,M as SelectAllEnabledWithSections,S as StaticItems,F as StaticSections,Y as StaticSectionsOpen,R as WithHelpPopover,A as WithTags,Q as __namedExportsOrder,b as default};