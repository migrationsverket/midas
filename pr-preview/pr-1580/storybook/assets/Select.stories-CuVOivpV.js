import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-BWPDF9mI.js";import{$ as n,et as ee}from"./useLoadMoreSentinel-DK2btJ_b.js";import{n as r,t as i}from"./Text-YZJ8jiB2.js";import{n as te,t as a}from"./Select-T2t18NgS.js";import{n as o,t as s}from"./ListBoxItem-BfbHIcok.js";import{i as ne,n as re,r as c,t as l}from"./ListBoxHeader-DPNMm3R4.js";import{d as ie,n as ae,o as u,u as d}from"./iframe-OIa_c-W1.js";import{n as oe,t as f}from"./childrenSource-Hmbgjm9e.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{u(),p=t(),ee(),te(),re(),o(),ne(),oe(),r(),m=ae(),h={component:a,title:`Components/Select`,tags:[`autodocs`],parameters:f(`Select`,`{item => <ListBoxItem {...item}>{item.name}</ListBoxItem>}`),args:{children:e=>(0,m.jsx)(s,{...e,children:e.name}),description:`Description`,isDisabled:!1,isSelectableAll:!1,label:`Label`,items:d,placeholder:`Select an option`,selectionMode:`single`,showTags:!1,errorPosition:`top`,size:`large`}},g=e=>({...e,args:{...e.args,defaultOpen:!0},decorators:[e=>(0,m.jsx)(`div`,{style:{minHeight:`30rem`},children:(0,m.jsx)(e,{})})]}),_={args:{label:`label`,description:`static`,children:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(s,{children:`Hello`}),(0,m.jsx)(s,{children:`Goodbye`})]})}},v={},y={args:{description:`Kiwi and ananas are pre-selected`,defaultValue:[`kiwi`,`ananas`],selectionMode:`multiple`}},b={args:{description:void 0,defaultValue:`apelsin`},decorators:[e=>(0,m.jsx)(`div`,{style:{display:`flex`},children:(0,m.jsx)(e,{})})]},x={args:{description:void 0,defaultValue:[`kiwi`,`ananas`],selectionMode:`multiple`},decorators:[e=>(0,m.jsx)(`div`,{style:{display:`flex`},children:(0,m.jsx)(e,{})})]},S={args:{selectionMode:`multiple`,description:`All options are selected`,defaultValue:d.map(({id:e})=>e)}},C={parameters:{docs:{description:{story:`Avoid using disabled`}},a11y:{context:`body`,config:{rules:[{id:`color-contrast`,enabled:!1}]},options:{rules:{"color-contrast":{enabled:!1}}}}},args:{isDisabled:!0}},w={args:{description:`Kiwi is disabled`,disabledKeys:[`kiwi`]}},T={args:{isInvalid:!0,errorMessage:`Error msg`}},E={args:{selectionMode:`multiple`,showTags:!0,defaultValue:[`ananas`,`kiwi`]}},D={args:{selectionMode:`multiple`,isSelectableAll:!0}},O={args:{selectionMode:`multiple`,isSelectableAll:!0,disabledKeys:[`Banana`],children:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(c,{children:[(0,m.jsx)(l,{children:`Fruit`}),(0,m.jsx)(s,{id:`Apple`,children:`Apple`}),(0,m.jsx)(s,{id:`Banana`,children:`Banana`})]}),(0,m.jsxs)(c,{children:[(0,m.jsx)(l,{children:`Vegetables`}),(0,m.jsx)(s,{id:`Cabbage`,children:`Cabbage`}),(0,m.jsx)(s,{id:`Broccoli`,children:`Broccoli`})]})]})}},k={args:{...O.args,defaultValue:[`Banana`]}},A={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{...v.args,selectionMode:`single`,label:`Ärende`,placeholder:`Välj ärende`},render:e=>{let[t,n]=(0,p.useState)(null);return(0,m.jsx)(a,{...e,value:t,onChange:n,items:[{id:`12`,name:`tolv`},{id:`1`,name:`ett`},{id:`2`,name:`två`}]})}},j={args:{children:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(c,{children:[(0,m.jsx)(l,{children:`Fruit`}),(0,m.jsx)(s,{id:`Apple`,children:`Apple`}),(0,m.jsx)(s,{id:`Banana`,children:`Banana`})]}),(0,m.jsxs)(c,{children:[(0,m.jsx)(l,{children:`Vegetables`}),(0,m.jsx)(s,{id:`Cabbage`,children:`Cabbage`}),(0,m.jsx)(s,{id:`Broccoli`,children:`Broccoli`})]})]})}},M={tags:[`!autodocs`,`!snapshot`],args:{...j.args,listBoxProps:{virtualized:!1}}},N={parameters:f(`Select`,`{section => (
  <ListBoxSection id={section.name}>
    <ListBoxHeader>{section.name}</ListBoxHeader>
    <Collection items={section.children}>
      {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
    </Collection>
  </ListBoxSection>
)}`),args:{...v.args,items:ie,children:e=>(0,m.jsxs)(c,{id:e.name,children:[(0,m.jsx)(l,{children:e.name}),(0,m.jsx)(n,{items:e.children,children:e=>(0,m.jsx)(s,{id:e.id,children:e.name})})]})}},P={args:{popover:{children:`An assistive text that helps the user understand the field better.`,"aria-label":`Mer information`}}},F={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{selectionMode:`multiple`,isRequired:!0,showTags:!0,errorMessage:`Obligatoriskt fält`,defaultValue:[`ananas`,`kiwi`]},render:e=>(0,m.jsxs)(`form`,{onSubmit:e=>e.preventDefault(),children:[(0,m.jsx)(a,{...e}),(0,m.jsx)(`button`,{type:`submit`,children:`submit`})]})},I={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{selectionMode:`multiple`,isRequired:!0,errorMessage:`Obligatoriskt fält`,defaultValue:[`ananas`,`kiwi`]},render:e=>(0,m.jsxs)(`form`,{onSubmit:e=>e.preventDefault(),children:[(0,m.jsx)(a,{...e}),(0,m.jsx)(`button`,{type:`submit`,children:`submit`})]})},L={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{selectionMode:`multiple`,isSelectableAll:!0,isRequired:!0},render:e=>(0,m.jsxs)(`form`,{onSubmit:e=>{e.preventDefault()},children:[(0,m.jsx)(a,{...e}),(0,m.jsx)(`button`,{type:`submit`,children:`submit`})]})},R={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{selectionMode:`single`,isRequired:!0},render:e=>(0,m.jsxs)(`form`,{onSubmit:e=>{e.preventDefault()},children:[(0,m.jsx)(a,{...e}),(0,m.jsx)(`button`,{type:`submit`,children:`submit`})]})},z={tags:[`!dev`,`!autodocs`],args:{label:`Long words`,description:`just for test`,children:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(s,{children:`JavaScript­Select­Component`}),(0,m.jsx)(s,{children:`En lång mening utan några långa ord, bara mellanslag`}),(0,m.jsx)(s,{children:`En lång mening med ett jättelångt ord: pneumonoultramicroscopicsilicovolcanoconiosis`}),(0,m.jsx)(s,{children:`In an extraordinary demonstration of interdisciplinary collaboration, the hypermetropolitan university's neurophysiological research consortium unveiled a revolutionary apparatus designed to facilitate intercommunicational synchronization between artificially intelligent entities and biologically conscious organisms. The device, operating through electroencephalographic transmodulation and algorithmic contextualization, promises unprecedented advancements in cognitive enhancement, neuroplastic rehabilitation, and computational linguistics. Such an innovation, while theoretically transformative, also precipitates multifaceted bioethical deliberations concerning technopsychological autonomy and the potential dehumanization of consciousness through overmechanization.`})]})}},B={args:{children:(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(s,{id:`apple`,children:[(0,m.jsx)(i,{slot:`label`,children:`Äpple`}),(0,m.jsx)(i,{slot:`description`,children:`Sött och krispigt`})]}),(0,m.jsxs)(s,{id:`lemon`,children:[(0,m.jsx)(i,{slot:`label`,children:`Citron`}),(0,m.jsx)(i,{slot:`description`,children:`Surt och saftigt`})]}),(0,m.jsxs)(s,{id:`durian`,isDisabled:!0,children:[(0,m.jsx)(i,{slot:`label`,children:`Durian`}),(0,m.jsx)(i,{slot:`description`,children:`Slut i lager`})]})]})}},V={...g(v),tags:[`!dev`,`!autodocs`]},H={...g(y),tags:[`!dev`,`!autodocs`]},U={...g(w),tags:[`!dev`,`!autodocs`]},W={...g(D),tags:[`!dev`,`!autodocs`]},G={...g(k),tags:[`!dev`,`!autodocs`]},K={...g(j),tags:[`!dev`,`!autodocs`]},q={...g(z),tags:[`!dev`,`!autodocs`]},J={...g(B),tags:[`!dev`,`!autodocs`]},Y={args:{children:B.args?.children,selectionMode:`multiple`,defaultValue:[`apple`,`lemon`]}},X={...g(Y),tags:[`!dev`,`!autodocs`]},Z={tags:[`!dev`,`!autodocs`,`!snapshot`],args:{label:`Språk`,placeholder:`Välj språk`,description:`Du kan ändra det senare`}},Q=`StaticItems.Primary.DefaultValue.SingleInFlexRow.MultipleInFlexRow.AllKeysSelected.Disabled.DisabledOption.Invalid.WithTags.SelectAllEnabled.SelectAllEnabledWithSections.SelectAllEnabledWithPreselectedDisabledItem.DS872.StaticSections.NotVirtualized.DynamicSections.WithHelpPopover.RequiredMultipleWithTags.RequiredMultipleWithClearAll.RequiredMultipleSelectAll.RequiredSingleSelect.LongWords.TextSlots.PrimaryOpen.DefaultValueOpen.DisabledOptionOpen.SelectAllEnabledOpen.SelectAllEnabledWithPreselectedDisabledItemOpen.StaticSectionsOpen.LongWordsOpen.TextSlotsOpen.TextSlotsMultiple.TextSlotsMultipleOpen.Preview`.split(`.`),_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'label',
    description: 'static',
    children: <>
        <ListBoxItem>Hello</ListBoxItem>
        <ListBoxItem>Goodbye</ListBoxItem>
      </>
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    description: 'Kiwi and ananas are pre-selected',
    defaultValue: ['kiwi', 'ananas'],
    selectionMode: 'multiple'
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    description: undefined,
    defaultValue: 'apelsin'
  },
  decorators: [Story => <div style={{
    display: 'flex'
  }}>
        <Story />
      </div>]
}`,...b.parameters?.docs?.source},description:{story:`Fills the width in a container that sizes to its content, like a row of
filters, the same way as the other fields`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source},description:{story:`Fills the width in a container that sizes to its content, like a row of
filters, the same way as the other fields`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'multiple',
    description: 'All options are selected',
    defaultValue: options.map(({
      id
    }) => id)
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    description: 'Kiwi is disabled',
    disabledKeys: ['kiwi']
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    isInvalid: true,
    errorMessage: 'Error msg'
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'multiple',
    showTags: true,
    defaultValue: ['ananas', 'kiwi']
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'multiple',
    isSelectableAll: true
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    ...SelectAllEnabledWithSections.args,
    defaultValue: ['Banana']
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', '!snapshot'],
  args: {
    ...StaticSections.args,
    listBoxProps: {
      virtualized: false
    }
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    popover: {
      children: 'An assistive text that helps the user understand the field better.',
      'aria-label': 'Mer information'
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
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
}`,...B.parameters?.docs?.source},description:{story:"Use `<Text slot='label'>` and `<Text slot='description'>` to add a\ndescription to an option. The label is used as the option's `textValue`.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  ...open(Primary),
  tags: ['!dev', '!autodocs']
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  ...open(DefaultValue),
  tags: ['!dev', '!autodocs']
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...open(DisabledOption),
  tags: ['!dev', '!autodocs']
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...open(SelectAllEnabled),
  tags: ['!dev', '!autodocs']
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...open(SelectAllEnabledWithPreselectedDisabledItem),
  tags: ['!dev', '!autodocs']
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...open(StaticSections),
  tags: ['!dev', '!autodocs']
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  ...open(LongWords),
  tags: ['!dev', '!autodocs']
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  ...open(TextSlots),
  tags: ['!dev', '!autodocs']
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    children: TextSlots.args?.children,
    selectionMode: 'multiple',
    defaultValue: ['apple', 'lemon']
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  ...open(TextSlotsMultiple),
  tags: ['!dev', '!autodocs']
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    label: 'Språk',
    placeholder: 'Välj språk',
    description: 'Du kan ändra det senare'
  }
}`,...Z.parameters?.docs?.source},description:{story:`Shown on the components index in the docs, hidden from Storybook`,...Z.parameters?.docs?.description}}}})))()}$();export{S as AllKeysSelected,A as DS872,y as DefaultValue,H as DefaultValueOpen,C as Disabled,w as DisabledOption,U as DisabledOptionOpen,N as DynamicSections,T as Invalid,z as LongWords,q as LongWordsOpen,x as MultipleInFlexRow,M as NotVirtualized,Z as Preview,v as Primary,V as PrimaryOpen,L as RequiredMultipleSelectAll,I as RequiredMultipleWithClearAll,F as RequiredMultipleWithTags,R as RequiredSingleSelect,D as SelectAllEnabled,W as SelectAllEnabledOpen,k as SelectAllEnabledWithPreselectedDisabledItem,G as SelectAllEnabledWithPreselectedDisabledItemOpen,O as SelectAllEnabledWithSections,b as SingleInFlexRow,_ as StaticItems,j as StaticSections,K as StaticSectionsOpen,B as TextSlots,Y as TextSlotsMultiple,X as TextSlotsMultipleOpen,J as TextSlotsOpen,P as WithHelpPopover,E as WithTags,Q as __namedExportsOrder,h as default};