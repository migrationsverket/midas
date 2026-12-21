import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{ln as n,n as r}from"./iframe-BwiPlglq.js";import{i,n as a,r as o,t as s}from"./FileListItem-fcxDZvSB.js";import{n as c,t as l}from"./Modal-0JeP6gj7.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{u=t(n(),1),i(),a(),c(),d=r(),f={component:o,subcomponents:{FileListItem:s},title:`Components/FileList`,tags:[`autodocs`],args:{"aria-label":`Uploaded files`},render:e=>d.jsxs(o,{...e,children:[d.jsx(s,{fileName:`resume.pdf`,fileSize:`1.2 MB`,onDelete:()=>{}}),d.jsx(s,{fileName:`cover-letter.docx`,fileSize:`45 KB`,onDelete:()=>{}}),d.jsx(s,{fileName:`references.pdf`,fileSize:`3.4 MB`,onDelete:()=>{}})]})},p={},m={render:e=>d.jsxs(o,{...e,children:[d.jsx(s,{fileName:`resume.pdf`,onDelete:()=>{}}),d.jsx(s,{fileName:`cover-letter.docx`,onDelete:()=>{}})]})},h={tags:[`!snapshot`],render:e=>d.jsx(o,{...e,children:[]})},g={tags:[`!snapshot`],parameters:{docs:{description:{story:"Use `onCancel`, not `onDelete`, while `status='uploading'` — that's where you'd abort the actual in-flight request (`XMLHttpRequest.abort()`/`AbortController.abort()`). `onDelete` still works as a fallback if `onCancel` is omitted, but an upload that isn't actually aborted keeps running in the background after the row disappears."}}},render:e=>d.jsx(o,{...e,children:d.jsx(s,{fileName:`large-video.mp4`,fileSize:`128 MB`,status:`uploading`,onCancel:()=>{}})})},_={render:e=>d.jsx(o,{...e,children:d.jsx(s,{fileName:`large-video.mp4`,fileSize:`128 MB`,status:`uploading`,progress:40,onCancel:()=>{}})})},v={parameters:{docs:{description:{story:"`FileList` has no concept of an upload having completed vs. a file only ever existing locally — by the time `status='success'` is set, the file is presumably already persisted server-side. `onDelete` here is your only hook to remove it there too; if you only pop it from local state, the file stays wherever it was uploaded to."}}},render:e=>d.jsx(o,{...e,children:d.jsx(s,{fileName:`resume.pdf`,fileSize:`1.2 MB`,status:`success`,onDelete:()=>{}})})},y={render:e=>d.jsx(o,{...e,children:d.jsx(s,{fileName:`resume.pdf`,fileSize:`1.2 MB`,status:`error`,errorMessage:`Uppladdningen misslyckades. Kontrollera din anslutning och försök igen.`,onDelete:()=>{}})})},b={parameters:{docs:{description:{story:"Pass `onPreview` to show a preview button next to the delete button. It is only shown for idle and completed files, and opening the preview is up to you."}}},render:e=>d.jsxs(o,{...e,children:[d.jsx(s,{fileName:`passport.jpg`,fileSize:`2.1 MB`,status:`success`,onPreview:()=>{},onDelete:()=>{}}),d.jsx(s,{fileName:`certificate.pdf`,fileSize:`340 KB`,onPreview:()=>{},onDelete:()=>{}}),d.jsx(s,{fileName:`photo.png`,fileSize:`4.8 MB`,status:`uploading`,progress:40,onPreview:()=>{},onCancel:()=>{}}),d.jsx(s,{fileName:`notes.docx`,fileSize:`45 KB`,onDelete:()=>{}})]})},x=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320"><rect width="480" height="320" fill="#d6e4ea"/><circle cx="360" cy="90" r="40" fill="#f2c94c"/><path d="M0 320 L160 140 L280 260 L360 180 L480 320 Z" fill="#4f7f8f"/></svg>`)}`,S=e=>{let[t,n]=u.useState(null);return d.jsxs(d.Fragment,{children:[d.jsx(o,{...e,children:d.jsx(s,{fileName:`landscape.svg`,fileSize:`1 KB`,status:`success`,onPreview:()=>n(`landscape.svg`),onDelete:()=>{}})}),d.jsx(l,{title:t??``,isOpen:t!==null,onOpenChange:e=>!e&&n(null),children:d.jsx(`img`,{src:x,alt:t??``,style:{display:`block`,maxWidth:`100%`}})})]})},C={tags:[`!dev`,`!autodocs`,`!snapshot`],parameters:{docs:{description:{story:"FileList has no viewer of its own. Here the app opens the image in a `Modal` when the preview button is pressed."}}},render:e=>d.jsx(S,{...e})},w={render:e=>d.jsxs(o,{...e,children:[d.jsx(s,{fileName:`idle-file.pdf`,fileSize:`1.2 MB`,onDelete:()=>{}}),d.jsx(s,{fileName:`large-video.mp4`,fileSize:`128 MB`,status:`uploading`,progress:40,onCancel:()=>{}}),d.jsx(s,{fileName:`cover-letter.docx`,fileSize:`45 KB`,status:`success`,onDelete:()=>{}}),d.jsx(s,{fileName:`references.pdf`,fileSize:`3.4 MB`,status:`error`,errorMessage:`Uppladdningen misslyckades. Kontrollera din anslutning och försök igen.`,onDelete:()=>{}})]})},T=()=>{let[e,t]=u.useState(`uploading`),[n,r]=u.useState(0);return u.useEffect(()=>{if(e!==`uploading`)return;if(n>=100){let e=setTimeout(()=>t(`success`),300);return()=>clearTimeout(e)}let i=setTimeout(()=>r(e=>Math.min(e+20,100)),200);return()=>clearTimeout(i)},[e,n]),d.jsx(o,{"aria-label":`Test`,children:d.jsx(s,{fileName:`resume.pdf`,fileSize:`1.2 MB`,status:e,progress:e===`uploading`?n:void 0,onCancel:()=>{},onDelete:()=>{}})})},E={tags:[`!snapshot`],parameters:{docs:{description:{story:`Demonstrates the upload-complete animation: determinate progress reaching 100%, then a ring and checkmark that settle into a persistent success indicator rather than disappearing — success needs to stay visually distinct from idle.`}}},render:()=>d.jsx(T,{})},D=()=>{let[e,t]=u.useState(`uploading`);return u.useEffect(()=>{if(e!==`uploading`)return;let n=setTimeout(()=>t(`error`),1500);return()=>clearTimeout(n)},[e]),d.jsx(o,{"aria-label":`Test`,children:d.jsx(s,{fileName:`resume.pdf`,fileSize:`1.2 MB`,status:e,errorMessage:`Uppladdningen misslyckades. Kontrollera din anslutning och försök igen.`,onCancel:()=>{},onDelete:()=>{}})})},O={tags:[`!snapshot`],parameters:{docs:{description:{story:`Demonstrates the upload-failure transition: the icon collapses with no checkmark flourish, and the error message reveals below.`}}},render:()=>d.jsx(D,{})},k=({initialFiles:e})=>{let[t,n]=u.useState(e);return d.jsx(o,{"aria-label":`Test`,children:t.map(e=>d.jsx(s,{fileName:e,onDelete:()=>n(t=>t.filter(t=>t!==e))},e))})},A={tags:[`!dev`,`!autodocs`,`!snapshot`],render:e=>d.jsx(k,{...e})},j=[`Default`,`WithoutFileSize`,`Empty`,`Uploading`,`UploadingDeterminate`,`Success`,`Error`,`WithPreview`,`PreviewInModal`,`MixedStates`,`AnimatedCompletion`,`AnimatedFailure`,`FocusManagementTest`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <FileList {...args}>
      <FileListItem fileName='resume.pdf' onDelete={() => {
      // noop
    }} />
      <FileListItem fileName='cover-letter.docx' onDelete={() => {
      // noop
    }} />
    </FileList>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  // Reproduced twice on the same machine, back to back, no code changes in
  // between: fails visual regression with "Could not capture a stable
  // screenshot within 5000ms." Quarantined until root-caused — see PR #1367.
  tags: ['!snapshot'],
  render: args => <FileList {...args}>
      {[]}
    </FileList>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  tags: ['!snapshot'],
  parameters: {
    docs: {
      description: {
        story: "Use \`onCancel\`, not \`onDelete\`, while \`status='uploading'\` — that's where you'd abort the actual in-flight request (\`XMLHttpRequest.abort()\`/\`AbortController.abort()\`). \`onDelete\` still works as a fallback if \`onCancel\` is omitted, but an upload that isn't actually aborted keeps running in the background after the row disappears."
      }
    }
  },
  render: args => <FileList {...args}>
      <FileListItem fileName='large-video.mp4' fileSize='128 MB' status='uploading' onCancel={() => {
      // noop — in a real app, abort the in-flight upload request here
    }} />
    </FileList>
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <FileList {...args}>
      <FileListItem fileName='large-video.mp4' fileSize='128 MB' status='uploading' progress={40} onCancel={() => {
      // noop — in a real app, abort the in-flight upload request here
    }} />
    </FileList>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "\`FileList\` has no concept of an upload having completed vs. a file only ever existing locally — by the time \`status='success'\` is set, the file is presumably already persisted server-side. \`onDelete\` here is your only hook to remove it there too; if you only pop it from local state, the file stays wherever it was uploaded to."
      }
    }
  },
  render: args => <FileList {...args}>
      <FileListItem fileName='resume.pdf' fileSize='1.2 MB' status='success' onDelete={() => {
      // noop — in a real app, this is likely a server-side delete call
    }} />
    </FileList>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <FileList {...args}>
      <FileListItem fileName='resume.pdf' fileSize='1.2 MB' status='error' errorMessage='Uppladdningen misslyckades. Kontrollera din anslutning och försök igen.' onDelete={() => {
      // noop
    }} />
    </FileList>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Pass \`onPreview\` to show a preview button next to the delete button. It is only shown for idle and completed files, and opening the preview is up to you.'
      }
    }
  },
  render: args => <FileList {...args}>
      <FileListItem fileName='passport.jpg' fileSize='2.1 MB' status='success' onPreview={() => {
      // noop
    }} onDelete={() => {
      // noop
    }} />
      <FileListItem fileName='certificate.pdf' fileSize='340 KB' onPreview={() => {
      // noop
    }} onDelete={() => {
      // noop
    }} />
      <FileListItem fileName='photo.png' fileSize='4.8 MB' status='uploading' progress={40} onPreview={() => {
      // noop
    }} onCancel={() => {
      // noop
    }} />
      <FileListItem fileName='notes.docx' fileSize='45 KB' onDelete={() => {
      // noop
    }} />
    </FileList>
}`,...b.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  // Only used by the tests, to show that the app can open its own preview.
  // Hidden from Storybook and docs, and the screenshot would be the same as
  // WithPreview since the modal only opens on press
  tags: ['!dev', '!autodocs', '!snapshot'],
  parameters: {
    docs: {
      description: {
        story: 'FileList has no viewer of its own. Here the app opens the image in a \`Modal\` when the preview button is pressed.'
      }
    }
  },
  render: args => <PreviewInModalContainer {...args} />
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <FileList {...args}>
      <FileListItem fileName='idle-file.pdf' fileSize='1.2 MB' onDelete={() => {
      // noop
    }} />
      <FileListItem fileName='large-video.mp4' fileSize='128 MB' status='uploading' progress={40} onCancel={() => {
      // noop
    }} />
      <FileListItem fileName='cover-letter.docx' fileSize='45 KB' status='success' onDelete={() => {
      // noop
    }} />
      <FileListItem fileName='references.pdf' fileSize='3.4 MB' status='error' errorMessage='Uppladdningen misslyckades. Kontrollera din anslutning och försök igen.' onDelete={() => {
      // noop
    }} />
    </FileList>
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  tags: ['!snapshot'],
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates the upload-complete animation: determinate progress reaching 100%, then a ring and checkmark that settle into a persistent success indicator rather than disappearing — success needs to stay visually distinct from idle.'
      }
    }
  },
  render: () => <AnimatedCompletionDemo />
}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  tags: ['!snapshot'],
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates the upload-failure transition: the icon collapses with no checkmark flourish, and the error message reveals below.'
      }
    }
  },
  render: () => <AnimatedFailureDemo />
}`,...O.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  tags: ['!dev', '!autodocs', '!snapshot'],
  render: args => <FocusTestContainer {...args} />
}`,...A.parameters?.docs?.source}}}})))()}M();export{E as AnimatedCompletion,O as AnimatedFailure,p as Default,h as Empty,y as Error,A as FocusManagementTest,w as MixedStates,C as PreviewInModal,v as Success,g as Uploading,_ as UploadingDeterminate,b as WithPreview,m as WithoutFileSize,j as __namedExportsOrder,f as default};