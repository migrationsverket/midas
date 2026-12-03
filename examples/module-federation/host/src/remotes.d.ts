declare module 'cases/menu' {
  export const useMenu: import('../../mfe').MfeMenuModule['useMenu']
}
declare module 'cases/App' {
  const App: (props: import('../../mfe').MfeAppProps) => React.JSX.Element
  export default App
}
declare module 'reports/menu' {
  export const useMenu: import('../../mfe').MfeMenuModule['useMenu']
}
declare module 'reports/App' {
  const App: (props: import('../../mfe').MfeAppProps) => React.JSX.Element
  export default App
}
