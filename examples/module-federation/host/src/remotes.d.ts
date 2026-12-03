declare module 'cases/menu' {
  export const menu: import('../../mfe').MfeMenu
}
declare module 'cases/App' {
  const App: (props: import('../../mfe').MfeAppProps) => React.JSX.Element
  export default App
}
declare module 'reports/menu' {
  export const menu: import('../../mfe').MfeMenu
}
declare module 'reports/App' {
  const App: (props: import('../../mfe').MfeAppProps) => React.JSX.Element
  export default App
}
