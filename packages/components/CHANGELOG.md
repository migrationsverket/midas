## 18.4.0 (2026-12-21)

### 🚀 Features

- **components,date-picker:** always show six weeks in the calendar ([#1586](https://github.com/migrationsverket/midas/pull/1586))

### 🔧 Maintenance

- replace tsconfig paths with project refs ([627d369b34d](https://github.com/migrationsverket/midas/commit/627d369b34d))
- resolve workspace packages via exports ([25d839843cf](https://github.com/migrationsverket/midas/commit/25d839843cf))
- link the projects as npm workspaces ([cf682842c55](https://github.com/migrationsverket/midas/commit/cf682842c55))

## 18.3.2 (2026-12-18)

### 🚀 Features

- **theme:** add size.icon-display and use it in EmptyState ([#1579](https://github.com/migrationsverket/midas/pull/1579))

### 🧱 Updated Dependencies

- Updated theme to 4.1.0

## 18.3.1 (2026-12-17)

### 🩹 Fixes

- **deps:** go back to webdriverio 9 ([#1581](https://github.com/migrationsverket/midas/pull/1581))

### 🧱 Updated Dependencies

- Updated theme to 4.0.1

## 18.3.0 (2026-12-16)

### 🚀 Features

- **components,list-box:** style label and description slots ([#1577](https://github.com/migrationsverket/midas/pull/1577))

## 18.2.0 (2026-12-15)

### 🚀 Features

- **components,breadcrumbs:** add overflow menu ([#1532](https://github.com/migrationsverket/midas/pull/1532))

## 18.1.2 (2026-12-15)

### 🩹 Fixes

- **components,datepicker-styles,select-styles,table-styles:** require theme 4 ([228bf3cec0c](https://github.com/migrationsverket/midas/commit/228bf3cec0c))

### 📖 Documentation changes

- **components,link:** say that the icon is placed to the right ([37c95410357](https://github.com/migrationsverket/midas/commit/37c95410357))

## 18.1.1 (2026-12-15)

### 🩹 Fixes

- **components,popover:** skip the closing transition when the user prefers reduced motion ([2ce39bcd577](https://github.com/migrationsverket/midas/commit/2ce39bcd577))

### 📖 Documentation changes

- **components,combobox:** use items for server-filtered lists instead of defaultFilter ([0d5f4adaa3a](https://github.com/migrationsverket/midas/commit/0d5f4adaa3a))

## 18.1.0 (2026-12-15)

### 🚀 Features

- **components,tag:** show the remove button when the TagGroup has onRemove ([67113ec7a63](https://github.com/migrationsverket/midas/commit/67113ec7a63))

### 🩹 Fixes

- **components,combobox:** don't let Delete remove tags in a read-only ComboBox ([bbc0fcd28bd](https://github.com/migrationsverket/midas/commit/bbc0fcd28bd))

# 18.0.0 (2026-12-14)

### 🚀 Features

- **components,combobox:** add multi select ([f5294d9cd27](https://github.com/migrationsverket/midas/commit/f5294d9cd27))
- ⚠️  **components,layout:** drop wildcard exports ([#1556](https://github.com/migrationsverket/midas/pull/1556))
- ⚠️  **components,tag:** remove the old color names ([80637a83559](https://github.com/migrationsverket/midas/commit/80637a83559))
- **components,table-styles:** follow LucideProvider ([d991934d838](https://github.com/migrationsverket/midas/commit/d991934d838))
- **components:** warn about split React Aria copies ([ed3ffa8510b](https://github.com/migrationsverket/midas/commit/ed3ffa8510b))
- ⚠️  **components,layout,table-styles:** use peer dependencies ([87f2cc93938](https://github.com/migrationsverket/midas/commit/87f2cc93938))
- **components,layout:** deprecate the old Layout in favour of @midas-ds/layout ([1c9bc8c1435](https://github.com/migrationsverket/midas/commit/1c9bc8c1435))
- ⚠️  **components,tag:** remove dismissable, type and the automatic TagList ([35c17992690](https://github.com/migrationsverket/midas/commit/35c17992690))
- ⚠️  **components,button,popover,radio:** remove the old props type aliases ([3147faf844b](https://github.com/migrationsverket/midas/commit/3147faf844b))
- ⚠️  **components,color-scheme-switch:** remove defaultValue ([dd209ead0bc](https://github.com/migrationsverket/midas/commit/dd209ead0bc))
- ⚠️  **components,search-field:** remove the built-in submit button ([7c2189c69c2](https://github.com/migrationsverket/midas/commit/7c2189c69c2))
- ⚠️  **components,accordion:** remove hasBackground ([893ba54a92c](https://github.com/migrationsverket/midas/commit/893ba54a92c))
- ⚠️  **components,card:** remove CardActionArea ([f96e75a5558](https://github.com/migrationsverket/midas/commit/f96e75a5558))

### 🩹 Fixes

- **components,combobox:** keep tags when read-only ([90fbca13717](https://github.com/migrationsverket/midas/commit/90fbca13717))
- **components,list-box:** keep the popover in line with its trigger at the viewport edge ([ef59f06c898](https://github.com/migrationsverket/midas/commit/ef59f06c898))
- ⚠️  **components,search-field:** fill the width like the other fields ([163496077a3](https://github.com/migrationsverket/midas/commit/163496077a3))
- ⚠️  **components,date-picker:** fill the width like the other fields ([b7eabe38702](https://github.com/migrationsverket/midas/commit/b7eabe38702))
- ⚠️  **components,combobox:** fill the width like the other fields ([e6cd3571e2a](https://github.com/migrationsverket/midas/commit/e6cd3571e2a))
- **components,select:** show the whole placeholder and value when the Select is narrow ([d94f36a3b43](https://github.com/migrationsverket/midas/commit/d94f36a3b43))
- ⚠️  **components,select:** fill the width like the other fields ([5acfef39e05](https://github.com/migrationsverket/midas/commit/5acfef39e05))
- ⚠️  **components,combobox:** pass items to React Aria so controlled lists are not filtered ([4c547b148ee](https://github.com/migrationsverket/midas/commit/4c547b148ee))

### 🏭 Refactoring

- **components,select:** move SelectionMode to the common types ([650de8ef34d](https://github.com/migrationsverket/midas/commit/650de8ef34d))
- **components,tag:** simplify selecting the color class ([41b56a44c0c](https://github.com/migrationsverket/midas/commit/41b56a44c0c))
- **components,clear-button:** use a plain function instead of React.FC ([ae3a1b4cb62](https://github.com/migrationsverket/midas/commit/ae3a1b4cb62))

### 📖 Documentation changes

- install, Lucide and v18 migration guides ([ae80ca33696](https://github.com/migrationsverket/midas/commit/ae80ca33696))

### 🔧 Maintenance

- **components,datepicker-styles,select-styles,table-styles:** accept theme 4 alongside theme 3 ([a44d925ab73](https://github.com/migrationsverket/midas/commit/a44d925ab73))

### 🧪 Tests updated

- update visual regression screenshots ([e7bcd64cd03](https://github.com/migrationsverket/midas/commit/e7bcd64cd03))
- update visual regression screenshots ([5768c66b908](https://github.com/migrationsverket/midas/commit/5768c66b908))
- **components,button:** check that the explanation closes on Escape ([983362672f7](https://github.com/migrationsverket/midas/commit/983362672f7))

### ⚠️  Breaking Changes

- **components,search-field:** fill the width like the other fields  ([163496077a3](https://github.com/migrationsverket/midas/commit/163496077a3))
  SearchField now fills its container (width: 100%) like TextField and Select. A SearchField in a flex row that should stay as wide as its content needs width: auto.
- **components,date-picker:** fill the width like the other fields  ([b7eabe38702](https://github.com/migrationsverket/midas/commit/b7eabe38702))
  DatePicker and DateRangePicker now fill their container (width: 100%) like TextField and Select. A date picker in a flex row that should stay as wide as its content needs width: auto.
- **components,combobox:** fill the width like the other fields  ([e6cd3571e2a](https://github.com/migrationsverket/midas/commit/e6cd3571e2a))
  ComboBox now fills its container (width: 100%) like TextField and Select. A ComboBox in a flex row that should stay as wide as its content needs width: auto.
- **components,layout:** drop wildcard exports  ([#1556](https://github.com/migrationsverket/midas/pull/1556))
- **components,tag:** remove the old color names  ([80637a83559](https://github.com/migrationsverket/midas/commit/80637a83559))
  Tag no longer accepts blue, green, yellow, lagoonblue, purple, orange and red. Use sky, mint, cream, lagoon, lavender, peach and pippin.
- **components,layout,table-styles:** use peer dependencies  ([87f2cc93938](https://github.com/migrationsverket/midas/commit/87f2cc93938))
  react-aria-components, react-aria, react-stately and
  lucide-react are peer dependencies, and @midas-ds/layout and
  @midas-ds/table-styles peer on @midas-ds/components. Install them in the
  app, keep the three React Aria packages on the same release, and update
  lucide-react to 1.x. See /get-started/upgrade-to-v18.
- **components,select:** fill the width like the other fields  ([5acfef39e05](https://github.com/migrationsverket/midas/commit/5acfef39e05))
  Select now fills its container (width: 100%) like TextField and ComboBox. A Select in a flex row that should stay as wide as its content needs width: auto.
- **components,tag:** remove dismissable, type and the automatic TagList  ([35c17992690](https://github.com/migrationsverket/midas/commit/35c17992690))
  Tag no longer accepts dismissable and type, use isDismissable and color instead. TagGroup no longer wraps its children in a TagList, add the TagList yourself.
- **components,button,popover,radio:** remove the old props type aliases  ([3147faf844b](https://github.com/migrationsverket/midas/commit/3147faf844b))
  MidasButton, MidasPopoverProps and MVDSRadioGroupProps are removed. Use ButtonProps, PopoverProps and RadioGroupProps instead.
- **components,color-scheme-switch:** remove defaultValue  ([dd209ead0bc](https://github.com/migrationsverket/midas/commit/dd209ead0bc))
  ColorSchemeSwitch no longer accepts defaultValue. Use defaultScheme with a single value instead of a Set.
- **components,search-field:** remove the built-in submit button  ([7c2189c69c2](https://github.com/migrationsverket/midas/commit/7c2189c69c2))
  SearchField no longer renders a submit button, and showButton and buttonText are removed. Enter still calls onSubmit. Compose your own Button next to the field if you need one.
- **components,accordion:** remove hasBackground  ([893ba54a92c](https://github.com/migrationsverket/midas/commit/893ba54a92c))
  AccordionItem no longer accepts hasBackground. Use contentBackground='inherit' instead of hasBackground={false}, and remove hasBackground otherwise.
- **components,card:** remove CardActionArea  ([f96e75a5558](https://github.com/migrationsverket/midas/commit/f96e75a5558))
  CardActionArea is removed. Use CardActions with one or more buttons, or CardLink if the whole card should be a link.
- **components,combobox:** pass items to React Aria so controlled lists are not filtered  ([4c547b148ee](https://github.com/migrationsverket/midas/commit/4c547b148ee))
  items are no longer filtered by the search text. Use defaultItems for a static list that should be filtered.

### 🧱 Updated Dependencies

- Updated theme to 4.0.0

## 17.43.0 (2026-12-09)

### 🚀 Features

- **components,checkbox:** add isContained for a card look on small screens ([6300a034b06](https://github.com/migrationsverket/midas/commit/6300a034b06))

### 📖 Documentation changes

- **docs,checkbox:** describe isContained ([7c05f953ccc](https://github.com/migrationsverket/midas/commit/7c05f953ccc))

### 🧪 Tests updated

- update visual regression screenshots ([45251c88a44](https://github.com/migrationsverket/midas/commit/45251c88a44))

## 17.42.0 (2026-12-08)

### 🚀 Features

- **components,tag:** deprecate the old color names ([67e3faa73a8](https://github.com/migrationsverket/midas/commit/67e3faa73a8))

## 17.41.0 (2026-12-08)

### 🚀 Features

- **components,button:** use the active token when an unavailable button is pressed ([41b20ea84d5](https://github.com/migrationsverket/midas/commit/41b20ea84d5))
- **components,button:** add isUnavailable for buttons that look unavailable but stay pressable ([8ffbd06ed0d](https://github.com/migrationsverket/midas/commit/8ffbd06ed0d))

### 📖 Documentation changes

- **components,button:** add a story where the button becomes available ([c9743bbadab](https://github.com/migrationsverket/midas/commit/c9743bbadab))
- **components,radio:** use a label without a hyphen in the index preview ([0e77db9f967](https://github.com/migrationsverket/midas/commit/0e77db9f967))

### 🧱 Updated Dependencies

- Updated theme to 3.18.0

## 17.40.0 (2026-12-03)

### 🚀 Features

- **components:** warn about duplicate Midas copies ([1299a82d552](https://github.com/migrationsverket/midas/commit/1299a82d552))

### 🔧 Maintenance

- **components:** copy package.json at build only ([97cebf7f47a](https://github.com/migrationsverket/midas/commit/97cebf7f47a))

## 17.39.2 (2026-12-03)

### 🩹 Fixes

- **components,breadcrumbs:** grey out the current page and separators in a disabled trail ([fabc9cf19f7](https://github.com/migrationsverket/midas/commit/fabc9cf19f7))
- **components,breadcrumbs:** style the current page as plain text ([04ec4952301](https://github.com/migrationsverket/midas/commit/04ec4952301))

### 📖 Documentation changes

- **components,combobox:** show server-side filtering, defaultItems and search on name and code ([639548730e6](https://github.com/migrationsverket/midas/commit/639548730e6))

### 🧪 Tests updated

- **components,combobox:** cover filtering of static and server-filtered lists ([74c414dbd0d](https://github.com/migrationsverket/midas/commit/74c414dbd0d))

## 17.39.1 (2026-12-02)

### 🩹 Fixes

- **components,grid:** keep a Grid with its own padding or border inside its parent ([c1d126fecf6](https://github.com/migrationsverket/midas/commit/c1d126fecf6))

### 📖 Documentation changes

- **components,badge:** add a playground and type Badge's props ([25d50a6517d](https://github.com/migrationsverket/midas/commit/25d50a6517d))
- **components:** document the default errorPosition and Logo size ([5349b265387](https://github.com/migrationsverket/midas/commit/5349b265387))

## 17.39.0 (2026-11-30)

### 🚀 Features

- **components:** re-export SubmenuTrigger and Keyboard ([d37fcbdb222](https://github.com/migrationsverket/midas/commit/d37fcbdb222))

### 🩹 Fixes

- **components:** keep React Aria's docs on the named re-exports ([43b0abdfcef](https://github.com/migrationsverket/midas/commit/43b0abdfcef))
- **components:** name the components re-exported from React Aria ([4026b8f9708](https://github.com/migrationsverket/midas/commit/4026b8f9708))

### 🏭 Refactoring

- **components:** gather the React Aria pass-through components in the aria module ([85aaa4a11c6](https://github.com/migrationsverket/midas/commit/85aaa4a11c6))

### 📖 Documentation changes

- **components,menu,select,list-box,breadcrumbs,popover:** show runnable code in the Storybook snippets ([d2cba1ef567](https://github.com/migrationsverket/midas/commit/d2cba1ef567))

### 🧪 Tests updated

- update visual regression screenshots ([e0a3ac00cf3](https://github.com/migrationsverket/midas/commit/e0a3ac00cf3))

## 17.38.3 (2026-11-27)

### 🩹 Fixes

- **components,table:** keep the sort indicator next to the column label ([15ba3828937](https://github.com/migrationsverket/midas/commit/15ba3828937))

## 17.38.2 (2026-11-25)

### 🩹 Fixes

- **components,date-field,time-field:** fill the width and pad both sides like the other fields ([503442a7677](https://github.com/migrationsverket/midas/commit/503442a7677))

### 📖 Documentation changes

- **components,popover:** show the popover open in the index preview ([edb1cfea3c5](https://github.com/migrationsverket/midas/commit/edb1cfea3c5))
- **components,toast:** show a single success toast in the index preview ([d299341653b](https://github.com/migrationsverket/midas/commit/d299341653b))
- **components,time-field:** match the index preview to DateField ([450edfa4cd1](https://github.com/migrationsverket/midas/commit/450edfa4cd1))
- **docs,components:** show FilePicker on the file upload index card ([a0b8edf641b](https://github.com/migrationsverket/midas/commit/a0b8edf641b))
- **components,empty-state:** show icon, text and button in the index preview ([93978b51b7a](https://github.com/migrationsverket/midas/commit/93978b51b7a))
- **components,stack:** match the index preview to Grid ([7be2b8000da](https://github.com/migrationsverket/midas/commit/7be2b8000da))
- **components,grid:** show empty columns in the index preview ([7f33e90eebd](https://github.com/migrationsverket/midas/commit/7f33e90eebd))
- **components,date-field:** widen the index preview ([46dde2acb78](https://github.com/migrationsverket/midas/commit/46dde2acb78))
- **components,card:** show a card with two actions in the index preview ([e8575d03335](https://github.com/migrationsverket/midas/commit/e8575d03335))
- **components,layout,table-styles:** add Preview stories for the components index ([f4636bcd6fd](https://github.com/migrationsverket/midas/commit/f4636bcd6fd))
- **components,file-trigger:** add a story ([05cb37d0cc5](https://github.com/migrationsverket/midas/commit/05cb37d0cc5))

## 17.38.1 (2026-11-24)

### 🩹 Fixes

- **components,button:** keep the icon at its size when the label wraps ([391a1df924b](https://github.com/migrationsverket/midas/commit/391a1df924b))

### 🧪 Tests updated

- **components,drop-zone:** run uploads in WebdriverIO ([6cb6cac6a3a](https://github.com/migrationsverket/midas/commit/6cb6cac6a3a))
- **components,file-picker:** upload from disk ([427fec0fad0](https://github.com/migrationsverket/midas/commit/427fec0fad0))

## 17.38.0 (2026-11-23)

### 🚀 Features

- **components,file-picker:** add FilePicker for file uploads ([d315d83320b](https://github.com/migrationsverket/midas/commit/d315d83320b))
- **components,file-trigger:** change default button variant ([d60c71ce913](https://github.com/migrationsverket/midas/commit/d60c71ce913))

### 🩹 Fixes

- **components,file-list:** move focus to the next row, not the first, when a row is removed ([c710f1dab54](https://github.com/migrationsverket/midas/commit/c710f1dab54))

## 17.37.0 (2026-11-20)

### 🚀 Features

- **components,menu:** add MenuHeader component ([a40cb37aa6b](https://github.com/migrationsverket/midas/commit/a40cb37aa6b))

### 📖 Documentation changes

- **docs:** add a prop playground to Button and ComboBox ([47ae949317a](https://github.com/migrationsverket/midas/commit/47ae949317a))

## 17.36.0 (2026-11-18)

### 🚀 Features

- **components,file-list:** allow preview for failed uploads ([9eefa45ed7b](https://github.com/migrationsverket/midas/commit/9eefa45ed7b))
- **components,file-list:** add an optional preview button ([cdce6cff9e3](https://github.com/migrationsverket/midas/commit/cdce6cff9e3))

### 🏭 Refactoring

- **components,file-list:** move preview focus handling into the row ([7a53427809e](https://github.com/migrationsverket/midas/commit/7a53427809e))

### 📖 Documentation changes

- **components,file-list:** describe all FileListItem props ([8d4a432c5c0](https://github.com/migrationsverket/midas/commit/8d4a432c5c0))

### 🔧 Maintenance

- **components,file-list:** hide the modal preview story ([bb6cfe9063b](https://github.com/migrationsverket/midas/commit/bb6cfe9063b))

### 🧪 Tests updated

- update visual regression screenshots ([0ce17025cfb](https://github.com/migrationsverket/midas/commit/0ce17025cfb))

## 17.35.0 (2026-11-17)

### 🚀 Features

- **components,empty-state:** new component EmptyState ([b25edcf1703](https://github.com/migrationsverket/midas/commit/b25edcf1703))
- **components,text,heading:** forward refs ([27348f56bcc](https://github.com/migrationsverket/midas/commit/27348f56bcc))

### 🩹 Fixes

- **components,button:** call handlers from RAC context once ([7f625ea237c](https://github.com/migrationsverket/midas/commit/7f625ea237c))

## 17.34.1 (2026-11-16)

### 🩹 Fixes

- **components,textarea:** only allow vertical resizing ([173a7b2ffcc](https://github.com/migrationsverket/midas/commit/173a7b2ffcc))

## 17.34.0 (2026-11-16)

### 🚀 Features

- **components:** re-export react-aria primitives ([#1478](https://github.com/migrationsverket/midas/pull/1478))

## 17.33.7 (2026-11-11)

### 🩹 Fixes

- **components,date-field,date-picker:** scroll segments in narrow fields ([a7ec7513411](https://github.com/migrationsverket/midas/commit/a7ec7513411))

## 17.33.6 (2026-11-09)

### 🩹 Fixes

- **test-browsers:** turn off the trace view under WebdriverIO ([f3dfebc7c37](https://github.com/migrationsverket/midas/commit/f3dfebc7c37))

## 17.33.5 (2026-11-09)

### 🧱 Updated Dependencies

- Updated theme to 3.17.9

## 17.33.4 (2026-11-06)

### 🩹 Fixes

- **components,checkbox,radio:** stretch group items horizontally ([94a9cb03f50](https://github.com/migrationsverket/midas/commit/94a9cb03f50))

### 📖 Documentation changes

- **components,radio:** hide single radio stories ([be4424382a6](https://github.com/migrationsverket/midas/commit/be4424382a6))

## 17.33.3 (2026-11-05)

### 🩹 Fixes

- **components,card:** keep support for horizontal prop ([07b6b01f2f1](https://github.com/migrationsverket/midas/commit/07b6b01f2f1))

## 17.33.2 (2026-10-29)

### 🩹 Fixes

- **textfield:** define a grid row for each template area ([1fb1e8d6dcb](https://github.com/migrationsverket/midas/commit/1fb1e8d6dcb))

### 🧪 Tests updated

- **components,calendar:** scroll the month option into view first ([c74cacebd46](https://github.com/migrationsverket/midas/commit/c74cacebd46))

## 17.33.1 (2026-10-29)

### 🩹 Fixes

- **components,toast:** handle skipped view transitions ([1245e406c11](https://github.com/migrationsverket/midas/commit/1245e406c11))

### 🔧 Maintenance

- **deps:** update vitest to v5 ([7841295f924](https://github.com/migrationsverket/midas/commit/7841295f924))

### 🧪 Tests updated

- **components,toast:** wait for the view transition before closing ([8e400d3778f](https://github.com/migrationsverket/midas/commit/8e400d3778f))
- **components:** add open overlay stories for visual baselines ([7e775268454](https://github.com/migrationsverket/midas/commit/7e775268454))

## 17.33.0 (2026-10-27)

### 🚀 Features

- **components,grid:** add 'box-sizing: border-box' ([e4cd21b43f5](https://github.com/migrationsverket/midas/commit/e4cd21b43f5))

### 🧪 Tests updated

- **components,modal:** stop the sticky focus test from leaking ([3b278ebd2f9](https://github.com/migrationsverket/midas/commit/3b278ebd2f9))

## 17.32.3 (2026-10-26)

### 🩹 Fixes

- **components,modal:** prevent scroll to top on body click ([0986a346c70](https://github.com/migrationsverket/midas/commit/0986a346c70))
- **components,modal:** keep focused fields clear of the sticky header and footer in WebKit ([577d2cf1d5b](https://github.com/migrationsverket/midas/commit/577d2cf1d5b))

### 🧪 Tests updated

- run the package tests nightly in real Chrome, Firefox and Edge ([#1421](https://github.com/migrationsverket/midas/pull/1421))
- run package tests in Firefox, WebKit and mobile emulation ([2616981547e](https://github.com/migrationsverket/midas/commit/2616981547e))

## 17.32.2 (2026-10-26)

### 🩹 Fixes

- **components,accordion:** add styling for native :focus-visible ([a5febf9ed8b](https://github.com/migrationsverket/midas/commit/a5febf9ed8b))

### 🔧 Maintenance

- **deps:** install typescript 7 alongside 6 and clean up tsconfigs ([70bf5240642](https://github.com/migrationsverket/midas/commit/70bf5240642))

## 17.32.1 (2026-10-19)

### 🩹 Fixes

- **components,tabs:** remove bold selection indicator ([f74514719bb](https://github.com/migrationsverket/midas/commit/f74514719bb))

### 🏭 Refactoring

- **components,tabs:** remove React.FC and destructure react imports ([68728c12952](https://github.com/migrationsverket/midas/commit/68728c12952))

### 📖 Documentation changes

- **components,badge:** use the icon button variant in badge examples ([0da87b2a175](https://github.com/migrationsverket/midas/commit/0da87b2a175))

## 17.32.0 (2026-10-14)

### 🚀 Features

- **components,modal:** implement new design ([185be7bb0cd](https://github.com/migrationsverket/midas/commit/185be7bb0cd))
- **components,modal:** add footer prop ([c75d08e15b8](https://github.com/migrationsverket/midas/commit/c75d08e15b8))

## 17.31.0 (2026-10-13)

### 🚀 Features

- **components,accordion:** add contentBackground prop and deprecate hasBackground ([3472b15f38d](https://github.com/migrationsverket/midas/commit/3472b15f38d))

## 17.30.2 (2026-10-13)

### 🚀 Features

- **visual-testing:** nx tool for visual test setup ([1775f05eaf7](https://github.com/migrationsverket/midas/commit/1775f05eaf7))

### 🧱 Updated Dependencies

- Updated theme to 3.17.8

## 17.30.1 (2026-10-09)

### 🩹 Fixes

- **components,layout,table-styles:** declare public type packages ([#1406](https://github.com/migrationsverket/midas/pull/1406))

## 17.30.0 (2026-10-09)

### 🚀 Features

- **components,layout,table-styles:** depend on lucide-react ([#1405](https://github.com/migrationsverket/midas/pull/1405))

### 🧱 Updated Dependencies

- Updated theme to 3.17.7

## 17.29.0 (2026-10-09)

### 🚀 Features

- **components,file-list:** name the file in screen reader output and announce upload errors ([37b3d4545b6](https://github.com/migrationsverket/midas/commit/37b3d4545b6))
- **components,file-list:** animate the upload-complete and upload-failed transitions ([76157f5d350](https://github.com/migrationsverket/midas/commit/76157f5d350))
- **components,file-list:** auto-restore focus to a sibling row on removal ([c5356b073ef](https://github.com/migrationsverket/midas/commit/c5356b073ef))
- **components,file-list,progress-bar:** add upload progress states and a circular ProgressBar ([935847ee8ce](https://github.com/migrationsverket/midas/commit/935847ee8ce))

### 🩹 Fixes

- **components,file-list:** read the upload state first in each row and separate name and size ([4ce25f2de0c](https://github.com/migrationsverket/midas/commit/4ce25f2de0c))
- **components,file-list:** only render the progress bar and checkmark in their own state ([d7a8371ed70](https://github.com/migrationsverket/midas/commit/d7a8371ed70))

### 🧪 Tests updated

- update visual regression screenshots ([7052703314c](https://github.com/migrationsverket/midas/commit/7052703314c))
- update visual regression screenshots ([c7c1aeca056](https://github.com/migrationsverket/midas/commit/c7c1aeca056))

## 17.28.2 (2026-10-08)

### 🩹 Fixes

- **components,text-field:** dim text color for isDisabled ([fd2792d0090](https://github.com/migrationsverket/midas/commit/fd2792d0090))

### 📖 Documentation changes

- **components,date-field,date-picker,text-area,time-field:** add stories ([8bf62618e81](https://github.com/migrationsverket/midas/commit/8bf62618e81))

### 🧪 Tests updated

- update visual regression screenshots ([11cc3df68e6](https://github.com/migrationsverket/midas/commit/11cc3df68e6))

## 17.28.1 (2026-10-08)

### 🩹 Fixes

- **components,radio,checkbox:** forward data-* attributes ([#1409](https://github.com/migrationsverket/midas/pull/1409))

## 17.28.0 (2026-10-08)

### 🚀 Features

- **components,stack:** add Stack component ([811b12f3cc2](https://github.com/migrationsverket/midas/commit/811b12f3cc2))

### 🧪 Tests updated

- **components,stack:** add visual regression baselines ([5653f8c8e8b](https://github.com/migrationsverket/midas/commit/5653f8c8e8b))
- remove chromatic ([7c0e6fe5135](https://github.com/migrationsverket/midas/commit/7c0e6fe5135))

## 17.27.5 (2026-10-07)

### 🩹 Fixes

- **storybook:** resolve a11y violations in Card and layout stories ([c11917e085a](https://github.com/migrationsverket/midas/commit/c11917e085a))

### 🧱 Updated Dependencies

- Updated theme to 3.17.6

## 17.27.4 (2026-10-05)

### 🏭 Refactoring

- **visual-report:** make it an Nx project written in TypeScript ([3b6e535f8a7](https://github.com/migrationsverket/midas/commit/3b6e535f8a7))

### 🧱 Updated Dependencies

- Updated theme to 3.17.5

## 17.27.3 (2026-10-05)

### 🧪 Tests updated

- update visual regression screenshots ([34ca19a305e](https://github.com/migrationsverket/midas/commit/34ca19a305e))
- **components:** clear hover states before taking screenshots ([2761d75004a](https://github.com/migrationsverket/midas/commit/2761d75004a))

### 🧱 Updated Dependencies

- Updated theme to 3.17.4

## 17.27.2 (2026-09-29)

### 🚀 Features

- **docgen:** generate API docs per package ([f30b97ee80d](https://github.com/migrationsverket/midas/commit/f30b97ee80d))

### 🧱 Updated Dependencies

- Updated theme to 3.17.3

## 17.27.1 (2026-09-28)

### 🩹 Fixes

- **components,layout:** keep @midas-ds imports in published types ([6229b621a3d](https://github.com/migrationsverket/midas/commit/6229b621a3d))
- **components:** keep render focus target from shifting layout under the cursor ([9c0b9902c3b](https://github.com/migrationsverket/midas/commit/9c0b9902c3b))
- **components,layout,table-styles:** update adobe dependencies ([bb54f8b7f4d](https://github.com/migrationsverket/midas/commit/bb54f8b7f4d))

### 🔧 Maintenance

- cleanup .ts -> .mts rename misses ([731bd176c35](https://github.com/migrationsverket/midas/commit/731bd176c35))
- **deps:** run npm update ([c349591751e](https://github.com/migrationsverket/midas/commit/c349591751e))
- **deps:** update vite related dependencies ([b484d858e76](https://github.com/migrationsverket/midas/commit/b484d858e76))

### 🧪 Tests updated

- **components:** update visual regression screenshots ([b0a27f03e41](https://github.com/migrationsverket/midas/commit/b0a27f03e41))
- change render method for visual regression tests ([197271b1e40](https://github.com/migrationsverket/midas/commit/197271b1e40))

### 🧱 Updated Dependencies

- Updated theme to 3.17.2

## 17.27.0 (2026-09-28)

### 🚀 Features

- **components,calendar:** add opt-in month/year picker to Calendar header ([66aaa354322](https://github.com/migrationsverket/midas/commit/66aaa354322))
- **components,list-box:** add small size for compact standalone lists ([4fc0d9acdd0](https://github.com/migrationsverket/midas/commit/4fc0d9acdd0))
- **components,select:** add small size to SelectTrigger for compact standalone selects ([e873817fb04](https://github.com/migrationsverket/midas/commit/e873817fb04))

### 🩹 Fixes

- **components,list-box:** use layer-02 tokens for the compact month/year picker list ([71947f918ce](https://github.com/migrationsverket/midas/commit/71947f918ce))
- **components:** remove dependency ([cbcbf9bc3a7](https://github.com/migrationsverket/midas/commit/cbcbf9bc3a7))
- **components,calendar:** use type-only import for CalendarDate to fix shared-singleton CI check ([a1dc4c9d700](https://github.com/migrationsverket/midas/commit/a1dc4c9d700))
- **components,calendar:** fix commitBehavior regression and calendar style-reset specificity ([1e16eee4048](https://github.com/migrationsverket/midas/commit/1e16eee4048))
- **components,calendar:** default RangeCalendar to commitBehavior=reset to avoid losing an in-progress selection ([29797a0a969](https://github.com/migrationsverket/midas/commit/29797a0a969))

### 🏭 Refactoring

- **components,calendar:** remove test id ([f438ab14be9](https://github.com/migrationsverket/midas/commit/f438ab14be9))
- **components,calendar:** remove implementation of calendar parts ([2155a551a54](https://github.com/migrationsverket/midas/commit/2155a551a54))
- **components,calendar:** extract shared CalendarPicker to remove duplication ([95afddb01d1](https://github.com/migrationsverket/midas/commit/95afddb01d1))
- **components,calendar:** drop React.FC across calendar components ([89130b5a8f1](https://github.com/migrationsverket/midas/commit/89130b5a8f1))

### 🧪 Tests updated

- **components:** update visual regression screenshots ([577a6fe2928](https://github.com/migrationsverket/midas/commit/577a6fe2928))
- **components:** update visual regression screenshots ([8739fcb1d91](https://github.com/migrationsverket/midas/commit/8739fcb1d91))
- **components,calendar:** add missing WithMonthYearPicker visual regression baselines ([3fd6f623052](https://github.com/migrationsverket/midas/commit/3fd6f623052))
- **components:** update visual regression screenshots ([5f5afd8f047](https://github.com/migrationsverket/midas/commit/5f5afd8f047))
- **components:** mock the date for visual regression ([78bbf4510e1](https://github.com/migrationsverket/midas/commit/78bbf4510e1))

## 17.26.0 (2026-09-23)

### 🚀 Features

- **components,dropzone:** add Dropzone as its own component with error/focus/drop-target states ([3b92846fd0c](https://github.com/migrationsverket/midas/commit/3b92846fd0c))

### 🩹 Fixes

- **components,drop-zone:** fix padding token, remove hardcoded height, and disabled border regression ([0bb4fb196ff](https://github.com/migrationsverket/midas/commit/0bb4fb196ff))

### 🔧 Maintenance

- **components,drop-zone:** rename dropzone folder and class, type WithFileTrigger story ([396d9c77381](https://github.com/migrationsverket/midas/commit/396d9c77381))
- **components,file-trigger:** rename file-upload folder, drop React.FC typing ([4e1d4638f93](https://github.com/migrationsverket/midas/commit/4e1d4638f93))

### 🧪 Tests updated

- **components,layout,table-styles,test-utils:** add translation coverage checks ([270662927ee](https://github.com/migrationsverket/midas/commit/270662927ee))

## 17.25.2 (2026-09-18)

### 🧱 Updated Dependencies

- Updated theme to 3.17.1

## 17.25.1 (2026-09-17)

### 🩹 Fixes

- **ci:** visual regression target build-dep + artifact upload ([#1370](https://github.com/migrationsverket/midas/pull/1370), [#1](https://github.com/migrationsverket/midas/issues/1), [#2](https://github.com/migrationsverket/midas/issues/2))

## 17.25.0 (2026-09-17)

### 🚀 Features

- **components,checkbox:** export CheckboxButton & CheckboxField ([#1361](https://github.com/migrationsverket/midas/pull/1361))

## 17.24.0 (2026-09-17)

### 🚀 Features

- **components,radio:** export RadioButton & RadioField ([#1359](https://github.com/migrationsverket/midas/pull/1359))

## 17.23.9 (2026-09-17)

### 🩹 Fixes

- **components:** externalize shared dependencies ([df23057046f](https://github.com/migrationsverket/midas/commit/df23057046f))

### 🔧 Maintenance

- **components:** configure @nx/dependency-checks ([1fb6371567b](https://github.com/migrationsverket/midas/commit/1fb6371567b))
- **components:** remove unnecessary lint bypass ([abc4c5e47ab](https://github.com/migrationsverket/midas/commit/abc4c5e47ab))

## 17.23.8 (2026-09-08)

### 🩹 Fixes

- **components,list-box,select,combobox:** remove fixed heading height ([8ebed768e6a](https://github.com/migrationsverket/midas/commit/8ebed768e6a))

### 📖 Documentation changes

- **components,list-box:** add story with long section headers ([c6ae188d36c](https://github.com/migrationsverket/midas/commit/c6ae188d36c))

### 🔧 Maintenance

- **components:** migrate to nx inferred tasks ([5dd289e7821](https://github.com/migrationsverket/midas/commit/5dd289e7821))

## 17.23.7 (2026-09-08)

### 🩹 Fixes

- **components,label:** fix InfoPopover focus ring clipped by following field ([d6786518e5b](https://github.com/migrationsverket/midas/commit/d6786518e5b))

## 17.23.6 (2026-09-04)

### 🩹 Fixes

- **components,layout:** declare undeclared runtime deps bundled from react-aria packages ([d74be6643f6](https://github.com/migrationsverket/midas/commit/d74be6643f6))

## 17.23.5 (2026-09-03)

### 🩹 Fixes

- **components,combobox,date-picker,select,search-field:** fix help popover button action ([1d62a6cf2ed](https://github.com/migrationsverket/midas/commit/1d62a6cf2ed))

### 📖 Documentation changes

- **components,checkbox,date-field,radio,time-field:** add story with help popover ([94e9cb6a98a](https://github.com/migrationsverket/midas/commit/94e9cb6a98a))

### 🧪 Tests updated

- **components,select,date-picker,search-field:** add test case for help popover ([1288ab6d49e](https://github.com/migrationsverket/midas/commit/1288ab6d49e))

## 17.23.4 (2026-09-01)

### 🩹 Fixes

- **components,link:** re-export RouterProvider explicitly to survive tree-shaking ([d8abaffc8f0](https://github.com/migrationsverket/midas/commit/d8abaffc8f0))

### 🔧 Maintenance

- **vite:** migrate off deprecated Nx vite plugins ([0c1d3e92996](https://github.com/migrationsverket/midas/commit/0c1d3e92996))
- **deps:** update nx to latest ([9876a06b4cf](https://github.com/migrationsverket/midas/commit/9876a06b4cf))

## 17.23.3 (2026-08-28)

### 🩹 Fixes

- **components,progress-bar:** use semantic tokens for background colors ([d5a3ad50bb5](https://github.com/migrationsverket/midas/commit/d5a3ad50bb5))

### 🧱 Updated Dependencies

- Updated theme to 3.17.0

## 17.23.2 (2026-08-28)

### 🩹 Fixes

- **components,table:** add cursor:pointer for selectable rows ([c21cec7e6f4](https://github.com/migrationsverket/midas/commit/c21cec7e6f4))

## 17.23.1 (2026-08-27)

### 🩹 Fixes

- **components,tabs:** remove animation when used in a dialog ([faecf1b0cae](https://github.com/migrationsverket/midas/commit/faecf1b0cae))

## 17.23.0 (2026-08-27)

### 🚀 Features

- **components,theme:** add layer-aware disabled field tokens ([e5626da5829](https://github.com/migrationsverket/midas/commit/e5626da5829))

### 🩹 Fixes

- **components,popover:** wire up field-02 layer tokens for Popover ([3a3eeb5c3bf](https://github.com/migrationsverket/midas/commit/3a3eeb5c3bf))

### 🧱 Updated Dependencies

- Updated theme to 3.16.0

## 17.22.0 (2026-08-24)

### 🚀 Features

- **components:** auto-select field token based on surface layer ([02e2915179c](https://github.com/migrationsverket/midas/commit/02e2915179c))

### 🩹 Fixes

- **components:** fix TS errors in WithFormFields and OnCard stories ([d2f63832cc0](https://github.com/migrationsverket/midas/commit/d2f63832cc0))

## 17.21.2 (2026-08-21)

### 🩹 Fixes

- **components,checkbox:** apply same disabled-item rule to CheckboxGroup select-all ([6b77e5a6e43](https://github.com/migrationsverket/midas/commit/6b77e5a6e43))
- **components,select:** preserve disabled items' selection through select-all/clear-all ([7f5ab431c09](https://github.com/migrationsverket/midas/commit/7f5ab431c09))
- **components,select:** only select real items in SelectAll ([0cab89d4283](https://github.com/migrationsverket/midas/commit/0cab89d4283))

### 🧪 Tests updated

- **components,select:** reproduce SelectAll bug with sections and disabled items ([458e1305dd6](https://github.com/migrationsverket/midas/commit/458e1305dd6))

## 17.21.1 (2026-08-18)

### 🩹 Fixes

- **components,select:** prevent popover from covering trigger's bottom border ([99c49d61f3e](https://github.com/migrationsverket/midas/commit/99c49d61f3e))

## 17.21.0 (2026-08-18)

### 🚀 Features

- **components, select:** add pressed state for trigger ([273c9f27673](https://github.com/migrationsverket/midas/commit/273c9f27673))

## 17.20.0 (2026-08-14)

### 🚀 Features

- **components,search-field:** add label and description support ([96dcf586333](https://github.com/migrationsverket/midas/commit/96dcf586333))

### 🩹 Fixes

- **components,badge:** pin badge to icon corner in width-constrained containers ([b1d8e302d10](https://github.com/migrationsverket/midas/commit/b1d8e302d10))

## 17.19.0 (2026-08-13)

### 🚀 Features

- **components,list-box:** add virtualized opt-out to ListBox/Select/ComboBox ([fc140394ec9](https://github.com/migrationsverket/midas/commit/fc140394ec9))

### 🩹 Fixes

- **components,combobox:** stop relying on ArrowDown to open in CI ([9b40aeb068a](https://github.com/migrationsverket/midas/commit/9b40aeb068a))
- **components,combobox:** fix flaky virtualized opt-out test in CI ([8b4f9bffe21](https://github.com/migrationsverket/midas/commit/8b4f9bffe21))

## 17.18.0 (2026-08-13)

### 🚀 Features

- **components,calendar:** make Calendar generic over selection mode ([8d5d4074ff7](https://github.com/migrationsverket/midas/commit/8d5d4074ff7))
- **components,deps:** bump react-aria-components to 1.20.0 ([b38ce4d3001](https://github.com/migrationsverket/midas/commit/b38ce4d3001))

### 🩹 Fixes

- **components,checkbox:** keep Checkbox functional with the new RAC API ([59b959a2238](https://github.com/migrationsverket/midas/commit/59b959a2238))
- **components,select:** thread generic type through SelectValue for RAC 1.20 ([9dac80b4a3d](https://github.com/migrationsverket/midas/commit/9dac80b4a3d))
- **components,date-picker:** drop unnecessary Dialog wrapper around Calendar popover ([#10430](https://github.com/migrationsverket/midas/issues/10430))
- **components,checkbox,radio:** use Space instead of Enter in keyboard tests ([0440d5274d4](https://github.com/migrationsverket/midas/commit/0440d5274d4))

### 📖 Documentation changes

- **components,date-picker:** add DateRangePicker story for anchor-date-aware isDateUnavailable ([157ca1e7740](https://github.com/migrationsverket/midas/commit/157ca1e7740))
- **components,calendar:** add RangeCalendar story for anchor-date-aware isDateUnavailable ([c4828b8f6b5](https://github.com/migrationsverket/midas/commit/c4828b8f6b5))

### 🧪 Tests updated

- **components,table:** verify interactive cell content works with RAC 1.20 ([08accacef11](https://github.com/migrationsverket/midas/commit/08accacef11))
- **components,combobox:** tolerate sub-pixel layout rounding in toggle-button overlap check ([46403b50321](https://github.com/migrationsverket/midas/commit/46403b50321))
- **components,menu:** update test-utils API for RAC 1.20 ([a2bc23753f0](https://github.com/migrationsverket/midas/commit/a2bc23753f0))

### 🧱 Updated Dependencies

- Updated theme to 3.15.5

## 17.17.3 (2026-07-08)

### 🧱 Updated Dependencies

- Updated theme to 3.15.4

## 17.17.2 (2026-07-08)

### 🩹 Fixes

- **components,select:** trigger required validation when clearing all selected items ([c883b438aac](https://github.com/migrationsverket/midas/commit/c883b438aac))

## 17.17.1 (2026-07-06)

### 🧱 Updated Dependencies

- Updated theme to 3.15.3

## 17.17.0 (2026-07-06)

### 🚀 Features

- **components,color-scheme-switch:** add ColorSchemeSwitchMenu compact dropdown variant ([e8dfb8e67dd](https://github.com/migrationsverket/midas/commit/e8dfb8e67dd))

### 🔧 Maintenance

- **workspace:** upgrade nx-stylelint to v19 and stylelint to v17 ([072ccfd0975](https://github.com/migrationsverket/midas/commit/072ccfd0975))

## 17.16.0 (2026-07-03)

### 🚀 Features

- **components,icons:** add ContrastFilled custom icon ([29e29ef5f05](https://github.com/migrationsverket/midas/commit/29e29ef5f05))

## 17.15.7 (2026-07-02)

### 🩹 Fixes

- **components,link:** add visually hidden label for new-tab and download icons ([afebdc4e492](https://github.com/migrationsverket/midas/commit/afebdc4e492))

## 17.15.6 (2026-07-02)

### 🧪 Tests updated

- **components,accordion:** replace misleading AccordionHasBackground story and add JSDoc ([8b6168f252a](https://github.com/migrationsverket/midas/commit/8b6168f252a))

### 🧱 Updated Dependencies

- Updated theme to 3.15.2

## 17.15.5 (2026-06-30)

### 🩹 Fixes

- **components,accordion:** ignore type prop when isContained is false ([29cf59b557c](https://github.com/migrationsverket/midas/commit/29cf59b557c))

## 17.15.4 (2026-06-30)

### 🩹 Fixes

- **components,calendar:** set chevron icon size to 20 in CalendarHeader ([10c24cb47dc](https://github.com/migrationsverket/midas/commit/10c24cb47dc))

### 🔧 Maintenance

- **workspace:** migrate Nx to 23.0.1 ([82bdb31fc57](https://github.com/migrationsverket/midas/commit/82bdb31fc57))

## 17.15.3 (2026-06-11)

### 🧱 Updated Dependencies

- Updated theme to 3.15.1

## 17.15.2 (2026-06-10)

### 🧱 Updated Dependencies

- Updated theme to 3.15.0

## 17.15.1 (2026-06-01)

### 🧱 Updated Dependencies

- Updated theme to 3.14.9

## 17.15.0 (2026-05-21)

### 🚀 Features

- **components,color-scheme-switch:** add scheme and onSchemeChange props ([428780719c2](https://github.com/migrationsverket/midas/commit/428780719c2))

## 17.14.9 (2026-05-21)

### 🧱 Updated Dependencies

- Updated theme to 3.14.8

## 17.14.8 (2026-05-12)

### 🧱 Updated Dependencies

- Updated theme to 3.14.7

## 17.14.7 (2026-05-11)

### 🩹 Fixes

- **components, search-field:** submit parent form on Enter when no onSubmit is provided ([aa984e2a998](https://github.com/migrationsverket/midas/commit/aa984e2a998))
- **components,layout:** add badge pattern to navigation docs and fix sidebar transition ([b46ae8a3141](https://github.com/migrationsverket/midas/commit/b46ae8a3141))

### 🧪 Tests updated

- **components, search-field:** add form submission behaviour tests ([0a04b3e0024](https://github.com/migrationsverket/midas/commit/0a04b3e0024))

## 17.14.6 (2026-05-11)

### 🩹 Fixes

- **components,card:** prevent CardBody margin-bottom from collapsing out of card ([6ef863330bb](https://github.com/migrationsverket/midas/commit/6ef863330bb))

## 17.14.5 (2026-05-11)

### 🩹 Fixes

- **theme,components,select-styles:** swap icon and icon-sm size token values ([25a693d3ea2](https://github.com/migrationsverket/midas/commit/25a693d3ea2))

### 🧱 Updated Dependencies

- Updated theme to 3.14.6

## 17.14.4 (2026-05-11)

### 🧱 Updated Dependencies

- Updated theme to 3.14.5

## 17.14.3 (2026-05-08)

### 🧱 Updated Dependencies

- Updated theme to 3.14.4

## 17.14.2 (2026-05-08)

### 🧱 Updated Dependencies

- Updated theme to 3.14.3

## 17.14.1 (2026-05-04)

### 🩹 Fixes

- **components,select:** import TagList from midas instead of react-aria-components ([f844b425f7b](https://github.com/migrationsverket/midas/commit/f844b425f7b))

## 17.14.0 (2026-04-28)

### 🚀 Features

- **components,card:** add CardHeader and CardBody, deprecate legacy patterns ([b5d2489d632](https://github.com/migrationsverket/midas/commit/b5d2489d632))

### 🧪 Tests updated

- **components,card:** update and extend card tests ([4a00f46e7bf](https://github.com/migrationsverket/midas/commit/4a00f46e7bf))

### 🧱 Updated Dependencies

- Updated theme to 3.14.2

## 17.13.3 (2026-04-24)

### 🩹 Fixes

- **components,layout:** add missing @react-aria and @react-stately dependencies ([2ae139e8c88](https://github.com/migrationsverket/midas/commit/2ae139e8c88))

## 17.13.2 (2026-04-22)

### 🧱 Updated Dependencies

- Updated theme to 3.14.1

## 17.13.1 (2026-04-22)

This was a version bump only for components to align it with other projects, there were no code changes.

## 17.13.0 (2026-04-20)

### 🚀 Features

- **theme,components,docs:** add dedicated primitives for tag color tokens ([a1b26d9a5fc](https://github.com/migrationsverket/midas/commit/a1b26d9a5fc))
- **components, tag:** add colors ([5817843f908](https://github.com/migrationsverket/midas/commit/5817843f908))

### 🩹 Fixes

- **theme,components,docs:** fix tag token architecture and add missing tests ([0e2bda65f86](https://github.com/migrationsverket/midas/commit/0e2bda65f86))

### 🏭 Refactoring

- **components, tag:** remove redundant css ([387b4758188](https://github.com/migrationsverket/midas/commit/387b4758188))

### 🧱 Updated Dependencies

- Updated theme to 3.14.0

## 17.12.1 (2026-04-16)

### 🧱 Updated Dependencies

- Updated theme to 3.13.1

## 17.12.0 (2026-04-15)

### 🚀 Features

- **components, modal:** create common modal-overlay component ([60a350bfe5e](https://github.com/migrationsverket/midas/commit/60a350bfe5e))

### 🩹 Fixes

- **components, modal:** move ref to modal element ([2cf8f0a7dc3](https://github.com/migrationsverket/midas/commit/2cf8f0a7dc3))
- **components,modal:** move overflow-y to dialog to fix scrollbar gap ([edb606f78cc](https://github.com/migrationsverket/midas/commit/edb606f78cc))
- **components, modal:** show keyboard focus indicator for the dialog ([5eda6a088e5](https://github.com/migrationsverket/midas/commit/5eda6a088e5))
- **components, modal:** use forwardRef ([1e6f94c27f0](https://github.com/migrationsverket/midas/commit/1e6f94c27f0))

### 🧱 Updated Dependencies

- Updated theme to 3.13.0

## 17.11.6 (2026-04-14)

### 🩹 Fixes

- **components, date-picker:** add forwardRef and generic type ([eba8d627dac](https://github.com/migrationsverket/midas/commit/eba8d627dac))

## 17.11.5 (2026-04-14)

### 🩹 Fixes

- **components, card:** change horizontal heading level ([26fe0e0241](https://github.com/migrationsverket/midas/commit/26fe0e0241))

## 17.11.4 (2026-04-14)

### 🧱 Updated Dependencies

- Updated theme to 3.12.22

## 17.11.3 (2026-04-14)

### 🩹 Fixes

- **components, grid:** change flex-wrap behavior for columns ([fee8817287](https://github.com/migrationsverket/midas/commit/fee8817287))

## 17.11.2 (2026-04-13)

### 🧱 Updated Dependencies

- Updated theme to 3.12.21

## 17.11.1 (2026-04-09)

### 🧱 Updated Dependencies

- Updated theme to 3.12.20

## 17.11.0 (2026-04-08)

### 🚀 Features

- **components:** add TimeField component ([3c88d5371d](https://github.com/migrationsverket/midas/commit/3c88d5371d))

### 🩹 Fixes

- **components,time-field:** make TimeFieldProps generic, remove React.FC and data-testid ([73599aadbd](https://github.com/migrationsverket/midas/commit/73599aadbd))

### 🏭 Refactoring

- **components,date-field,time-field:** wrap DateField and TimeField in forwardRef ([7bd91d2d07](https://github.com/migrationsverket/midas/commit/7bd91d2d07))
- **components,date-field:** make DateFieldProps generic and remove React.FC ([eefb171f3e](https://github.com/migrationsverket/midas/commit/eefb171f3e))

### 🧪 Tests updated

- **components,date-field,time-field:** add forwardRef tests for DateField and TimeField ([83f63f8692](https://github.com/migrationsverket/midas/commit/83f63f8692))

## 17.10.17 (2026-04-07)

### 🧱 Updated Dependencies

- Updated theme to 3.12.19

## 17.10.16 (2026-04-07)

### 🧱 Updated Dependencies

- Updated theme to 3.12.18

## 17.10.15 (2026-04-02)

### 🧱 Updated Dependencies

- Updated theme to 3.12.17

## 17.10.14 (2026-04-01)

### 🩹 Fixes

- **components, search-field:** set inputMode='search' as default ([4a0fe1a9bc](https://github.com/migrationsverket/midas/commit/4a0fe1a9bc))

### 📖 Documentation changes

- **components, textfield:** add numeric example ([8ae48988af](https://github.com/migrationsverket/midas/commit/8ae48988af))
- **components:** add autocomplete and inputmode stories ([7babb670fd](https://github.com/migrationsverket/midas/commit/7babb670fd))

## 17.10.13 (2026-03-30)

### 🩹 Fixes

- **components,link:** wrap hover rules in @media (hover: hover) to match LinkButton ([c71848b659](https://github.com/migrationsverket/midas/commit/c71848b659))
- **components,link:** consolidate hover rules to match LinkButton pattern ([0fa6c2ab09](https://github.com/migrationsverket/midas/commit/0fa6c2ab09))
- **components,link:** move redundant :hover rules under @media (hover: hover) ([cf8e2114a4](https://github.com/migrationsverket/midas/commit/cf8e2114a4))

## 17.10.12 (2026-03-30)

### 🧱 Updated Dependencies

- Updated theme to 3.12.16

## 17.10.11 (2026-03-30)

### 🩹 Fixes

- **components, select, combobox:** add relative max height to list-box ([de0767e0dc](https://github.com/migrationsverket/midas/commit/de0767e0dc))

## 17.10.10 (2026-03-27)

### 🩹 Fixes

- **components,table-styles,datepicker-styles,select-styles:** add user-select and touch-action to non-RAC interactive elements ([248294fd3e](https://github.com/migrationsverket/midas/commit/248294fd3e))

## 17.10.9 (2026-03-27)

### 🩹 Fixes

- **components,table:** bump sort icon touch opacity to 0.5 for WCAG contrast ([22adcd40fd](https://github.com/migrationsverket/midas/commit/22adcd40fd))
- **components,table:** show sort icon at low opacity on touch devices ([2b3f27b6b5](https://github.com/migrationsverket/midas/commit/2b3f27b6b5))
- **components,link-button:** consolidate hover rules under @media (hover: hover) ([6c6c2d9cd6](https://github.com/migrationsverket/midas/commit/6c6c2d9cd6))
- **components,link-button:** move redundant :hover rules under @media (hover: hover) ([c200e16ebe](https://github.com/migrationsverket/midas/commit/c200e16ebe))

### 🔧 Maintenance

- **components,link-button:** clean up disabled selector specificity in hover rules ([973a51e507](https://github.com/migrationsverket/midas/commit/973a51e507))

## 17.10.8 (2026-03-26)

### 🧪 Tests updated

- **components,menu:** clean up spec — remove duplicate test, drop wip comments ([c76b524d28](https://github.com/migrationsverket/midas/commit/c76b524d28))
- **components,menu:** migrate RAC test-utils experiment to use composeStories ([e55e27f2bd](https://github.com/migrationsverket/midas/commit/e55e27f2bd))
- **components,menu:** migrate spec to use composeStories ([5ffaf78336](https://github.com/migrationsverket/midas/commit/5ffaf78336))

### 🧱 Updated Dependencies

- Updated theme to 3.12.15

## 17.10.7 (2026-03-26)

### 🩹 Fixes

- **components,calendar:** add data-pressed state to day cells ([061d652521](https://github.com/migrationsverket/midas/commit/061d652521))

### 🔧 Maintenance

- **components,calendar:** remove dead flex properties on .calendar ([cfbf658aaf](https://github.com/migrationsverket/midas/commit/cfbf658aaf))

## 17.10.6 (2026-03-26)

### 🩹 Fixes

- **components,list-box:** add data-pressed state to ListBox items ([75df20d026](https://github.com/migrationsverket/midas/commit/75df20d026))

## 17.10.5 (2026-03-26)

### 🩹 Fixes

- **components, combobox:** replace onMouseuUp with onPointerUp ([2422daff1b](https://github.com/migrationsverket/midas/commit/2422daff1b))

## 17.10.4 (2026-03-26)

### 🩹 Fixes

- **components,checkbox:** replace :hover with [data-hovered] in compound states ([c4ea630b64](https://github.com/migrationsverket/midas/commit/c4ea630b64))
- **components, card:** add data-hovered selector for links ([aac30dc97f](https://github.com/migrationsverket/midas/commit/aac30dc97f))
- **components, select:** use data-hovered selector for buttons ([449cef9b27](https://github.com/migrationsverket/midas/commit/449cef9b27))
- **components, calendar:** use data-hovered selector for month buttons ([ee12d1434d](https://github.com/migrationsverket/midas/commit/ee12d1434d))

### 🧱 Updated Dependencies

- Updated theme to 3.12.14

## 17.10.3 (2026-03-26)

### 🩹 Fixes

- **components,date-field:** replace :hover with data-hovered on date segments ([b3746d7ba4](https://github.com/migrationsverket/midas/commit/b3746d7ba4))

## 17.10.2 (2026-03-26)

### 🩹 Fixes

- **components, list-box:** replace css :hover selector ([98fe486cb4](https://github.com/migrationsverket/midas/commit/98fe486cb4))

### 🏭 Refactoring

- **components, list-box:** utilize composeRenderProps helper ([2d67426360](https://github.com/migrationsverket/midas/commit/2d67426360))

### 📖 Documentation changes

- **components, file-trigger:** update dropzone example ([5e47955539](https://github.com/migrationsverket/midas/commit/5e47955539))

### 🧪 Tests updated

- **components, list-box:** add stories and tests ([e951065c3d](https://github.com/migrationsverket/midas/commit/e951065c3d))

## 17.10.1 (2026-03-24)

### 🏭 Refactoring

- **components, layout:** remove es2022 array method ([c75c7ace5d](https://github.com/migrationsverket/midas/commit/c75c7ace5d))

## 17.10.0 (2026-03-19)

### 🚀 Features

- **components,file-list:** localize delete button aria-label ([30410e821d](https://github.com/migrationsverket/midas/commit/30410e821d))
- **components,docs:** add FileList component ([dae5f056c2](https://github.com/migrationsverket/midas/commit/dae5f056c2))
- **components,color-scheme-switch:** deprecate defaultValue in favor of defaultScheme ([1c48d0b7f1](https://github.com/migrationsverket/midas/commit/1c48d0b7f1))

### 🩹 Fixes

- **components,file-list:** remove id prop from FileListItem ([688bb0b04a](https://github.com/migrationsverket/midas/commit/688bb0b04a))
- **components,file-list:** don't forward id to li element ([214378b006](https://github.com/migrationsverket/midas/commit/214378b006))
- **components,file-list:** correct font size and weight tokens for file name and size ([0ae7b21451](https://github.com/migrationsverket/midas/commit/0ae7b21451))
- **components,color-scheme-switch:** show focus ring on selected button ([b112b5f823](https://github.com/migrationsverket/midas/commit/b112b5f823))

### 🏭 Refactoring

- **components,docs,file-list:** replace GridList with plain list ([6046308cb3](https://github.com/migrationsverket/midas/commit/6046308cb3))

### 🔧 Maintenance

- **components,docs,file-list:** remove leftover id props from docs, spec and playground ([4439e37443](https://github.com/migrationsverket/midas/commit/4439e37443))
- **components,file-list:** remove id prop from stories ([0fb0bba495](https://github.com/migrationsverket/midas/commit/0fb0bba495))
- **components,file-list:** fix trailing blank line in css ([39b8525728](https://github.com/migrationsverket/midas/commit/39b8525728))
- **components,file-list:** fix empty interface lint error ([405d702ee9](https://github.com/migrationsverket/midas/commit/405d702ee9))
- **components,file-list:** fix lint errors ([d175b49ea4](https://github.com/migrationsverket/midas/commit/d175b49ea4))
- **components,color-scheme-switch:** fix button sizing and selected state styles ([fe5b1dc132](https://github.com/migrationsverket/midas/commit/fe5b1dc132))
- **components,color-scheme-switch:** replace hardcoded padding with space token ([3f29552fe2](https://github.com/migrationsverket/midas/commit/3f29552fe2))

## 17.9.0 (2026-03-19)

### 🚀 Features

- **components,search-field:** deprecate built-in submit button, fix a11y ([717b9b34ab](https://github.com/migrationsverket/midas/commit/717b9b34ab))

### 🩹 Fixes

- **components,search-field:** make built-in button non-breaking, add future flag ([4c6a0b985e](https://github.com/migrationsverket/midas/commit/4c6a0b985e))

### 🏭 Refactoring

- **components,search-field:** rebuild on RAC SearchField component ([86de78182e](https://github.com/migrationsverket/midas/commit/86de78182e))

### 📖 Documentation changes

- **components,search-field:** link v18 tracking issue from showButton JSDoc ([51c90e03b7](https://github.com/migrationsverket/midas/commit/51c90e03b7))

## 17.8.3 (2026-03-18)

### 🔧 Maintenance

- **components:** fix stylelint formatting errors ([37ec3ea5a0](https://github.com/migrationsverket/midas/commit/37ec3ea5a0))
- **components,theme:** standardize animation tokens and transitions ([09a2ce6a04](https://github.com/migrationsverket/midas/commit/09a2ce6a04))
- **components:** replace hardcoded spacing values with tokens ([127194d71c](https://github.com/migrationsverket/midas/commit/127194d71c))

### 🧱 Updated Dependencies

- Updated theme to 3.12.13

## 17.8.2 (2026-03-16)

### 🧱 Updated Dependencies

- Updated theme to 3.12.12

## 17.8.1 (2026-03-13)

### 🩹 Fixes

- **components, tag:** add box-sizing for consistent height ([b66bd4adfd](https://github.com/migrationsverket/midas/commit/b66bd4adfd))

## 17.8.0 (2026-03-12)

### 🚀 Features

- **components, radio:** accept function for children prop ([75260130c8](https://github.com/migrationsverket/midas/commit/75260130c8))
- **components, accordion:** accept function for children prop ([08bc1ba117](https://github.com/migrationsverket/midas/commit/08bc1ba117))

## 17.7.8 (2026-03-12)

### 🩹 Fixes

- **components,list-box:** fix horizontal scrollbar in chromium ([90993805d1](https://github.com/migrationsverket/midas/commit/90993805d1))
- **components,combobox:** prevent long input text from covering toggle button ([33120ccb81](https://github.com/migrationsverket/midas/commit/33120ccb81))

## 17.7.7 (2026-03-12)

### 🧱 Updated Dependencies

- Updated theme to 3.12.11

## 17.7.6 (2026-03-11)

### 🏭 Refactoring

- **layout:** rename folders and adjust module boundaries ([d403b2d226](https://github.com/migrationsverket/midas/commit/d403b2d226))
- **components, button:** use helper for rendering children functions ([594ee17430](https://github.com/migrationsverket/midas/commit/594ee17430))

## 17.7.5 (2026-03-11)

### 🩹 Fixes

- **components,table-styles:** update RAC to latest ([e2877fa6e2](https://github.com/migrationsverket/midas/commit/e2877fa6e2))

### 🏭 Refactoring

- **components,label:** remove local state ([f64cb9d51c](https://github.com/migrationsverket/midas/commit/f64cb9d51c))
- **components,popover:** enable context props ([aeae93325a](https://github.com/migrationsverket/midas/commit/aeae93325a))

### 🧱 Updated Dependencies

- Updated theme to 3.12.10

## 17.7.4 (2026-03-11)

### 🧱 Updated Dependencies

- Updated theme to 3.12.9

## 17.7.3 (2026-03-10)

### 🩹 Fixes

- **components, tag:** adjust vertical padding when using inline svg ([8258205085](https://github.com/migrationsverket/midas/commit/8258205085))

## 17.7.2 (2026-03-10)

### 🧱 Updated Dependencies

- Updated theme to 3.12.8

## 17.7.1 (2026-03-10)

### 🩹 Fixes

- **components, select:** merge provided popover styles ([a381092486](https://github.com/migrationsverket/midas/commit/a381092486))
- **components, tag:** adjust size of inline svgs ([d668bfdf77](https://github.com/migrationsverket/midas/commit/d668bfdf77))

## 17.7.0 (2026-03-10)

### 🚀 Features

- **components,tag:** add styles for inline icons ([0d6925f102](https://github.com/migrationsverket/midas/commit/0d6925f102))

### 🩹 Fixes

- **components,tag:** adjust vertical padding ([012e29f69c](https://github.com/migrationsverket/midas/commit/012e29f69c))

### 🏭 Refactoring

- **components,tag:** sort css attributes ([0be146e552](https://github.com/migrationsverket/midas/commit/0be146e552))

## 17.6.6 (2026-03-09)

### 🧱 Updated Dependencies

- Updated theme to 3.12.7

## 17.6.5 (2026-03-09)

### 🧱 Updated Dependencies

- Updated theme to 3.12.6

## 17.6.4 (2026-03-09)

### 🩹 Fixes

- **components, layout:** add "target" to SidebarLinkProps ([dead9e36ca](https://github.com/migrationsverket/midas/commit/dead9e36ca))

### 🧪 Tests updated

- **components, layout:** add tests for target="_blank" ([8e97dc9c93](https://github.com/migrationsverket/midas/commit/8e97dc9c93))

## 17.6.3 (2026-03-09)

This was a version bump only for components to align it with other projects, there were no code changes.

## 17.6.2 (2026-03-06)

### 🧱 Updated Dependencies

- Updated theme to 3.12.5

## 17.6.1 (2026-03-06)

### 🧱 Updated Dependencies

- Updated theme to 3.12.4

## 17.6.0 (2026-03-05)

### 🚀 Features

- **components,select:** add popoverProps passthrough ([1be0c77656](https://github.com/migrationsverket/midas/commit/1be0c77656))

## 17.5.5 (2026-03-04)

### 🩹 Fixes

- **components,select:** call commitValidation in SelectAll to clear invalid state after selection ([06be0e034f](https://github.com/migrationsverket/midas/commit/06be0e034f))

### 🔧 Maintenance

- **components,select:** remove unused getByText destructure ([caddd4498d](https://github.com/migrationsverket/midas/commit/caddd4498d))

## 17.5.4 (2026-03-02)

### 🧱 Updated Dependencies

- Updated theme to 3.12.3

## 17.5.3 (2026-02-26)

### 🧱 Updated Dependencies

- Updated theme to 3.12.2

## 17.5.2 (2026-02-26)

### 🧱 Updated Dependencies

- Updated theme to 3.12.1

## 17.5.1 (2026-02-25)

### 🩹 Fixes

- **components, breadcrumbs:** adjust styling according to spec ([0c08821279](https://github.com/migrationsverket/midas/commit/0c08821279))

## 17.5.0 (2026-02-25)

### 🚀 Features

- **components, info-banner:** change HTML element to aside ([e2df5f3877](https://github.com/migrationsverket/midas/commit/e2df5f3877))
- **components, info-banner:** add styling for unordered lists ([f048a5e9cb](https://github.com/migrationsverket/midas/commit/f048a5e9cb))

### 🏭 Refactoring

- **components, info-banner:** use react-stately controlled state hook ([d813124151](https://github.com/migrationsverket/midas/commit/d813124151))

### 🧪 Tests updated

- **components, info-banner:** add tests ([ddee571e0c](https://github.com/migrationsverket/midas/commit/ddee571e0c))

## 17.4.0 (2026-02-25)

### 🚀 Features

- **components,tabs:** add size prop with large/medium variants ([9a6c169311](https://github.com/migrationsverket/midas/commit/9a6c169311))

### 🧪 Tests updated

- **components, menu:** remove flaky keyboard interactions ([e7fc6cfb6d](https://github.com/migrationsverket/midas/commit/e7fc6cfb6d))

## 17.3.1 (2026-02-25)

### 🩹 Fixes

- **components:** give focus target a unique id to prevent ambiguous locator ([7cd771d591](https://github.com/migrationsverket/midas/commit/7cd771d591))
- **components,date-picker:** replace fragile tab-counting with role-based queries in tests ([fb5b0b060a](https://github.com/migrationsverket/midas/commit/fb5b0b060a))

### 🔧 Maintenance

- **components:** move render wrapper focus target outside React container ([3f17dd9030](https://github.com/migrationsverket/midas/commit/3f17dd9030))

### 🔙 Rollback changes

- **components:** restore original render wrapper ([9c6fcdc5a7](https://github.com/migrationsverket/midas/commit/9c6fcdc5a7))

## 17.3.0 (2026-02-24)

### 🚀 Features

- **components,theme:** migrate CSS from --midas-spacing-*/size-[0-9]* to --midas-space-*/size-* ([d770ac0e26](https://github.com/migrationsverket/midas/commit/d770ac0e26))

### 🔧 Maintenance

- **theme:** rename size token control-sm to control-md ([d7c0784e95](https://github.com/migrationsverket/midas/commit/d7c0784e95))
- **components:** fix prettier formatting after token rename ([a0b1333f96](https://github.com/migrationsverket/midas/commit/a0b1333f96))

### 🧱 Updated Dependencies

- Updated theme to 3.12.0

## 17.2.6 (2026-02-23)

### 🩹 Fixes

- **components, layout:** change font weight for active menu items ([9a67f61f63](https://github.com/migrationsverket/midas/commit/9a67f61f63))

## 17.2.5 (2026-02-23)

### 🩹 Fixes

- **components, textfield:** remove password reveal active background ([0f9750b6bd](https://github.com/migrationsverket/midas/commit/0f9750b6bd))

## 17.2.4 (2026-02-23)

### 🧱 Updated Dependencies

- Updated theme to 3.11.2

## 17.2.3 (2026-02-23)

### 🧱 Updated Dependencies

- Updated theme to 3.11.1

## 17.2.2 (2026-02-19)

### 🩹 Fixes

- **components, textfield:** toggle input type for password ([#1064](https://github.com/migrationsverket/midas/pull/1064))

## 17.2.1 (2026-02-19)

### 🩹 Fixes

- **components, textfield:** hide edge password reveal button ([#1063](https://github.com/migrationsverket/midas/pull/1063))

## 17.2.0 (2026-02-18)

### 🚀 Features

- **components, tag:** deprecate dismissable prop ([228210703b](https://github.com/migrationsverket/midas/commit/228210703b))
- **components, tag:** add color prop ([85ed37965d](https://github.com/migrationsverket/midas/commit/85ed37965d))

### 🩹 Fixes

- **components, tag:** replace color tokens ([311347b851](https://github.com/migrationsverket/midas/commit/311347b851))

### 🏭 Refactoring

- **components,tag:** use tag-scoped tokens instead of support tokens ([60a549a2f0](https://github.com/migrationsverket/midas/commit/60a549a2f0))

### 📖 Documentation changes

- **components, tag:** add stories for color variants ([d80920757c](https://github.com/migrationsverket/midas/commit/d80920757c))

### 🔧 Maintenance

- **components, tag:** add deprecation comment for lint tracking ([fa1dbcb0b0](https://github.com/migrationsverket/midas/commit/fa1dbcb0b0))

### 🧪 Tests updated

- **components, tag:** add test for deprecated dismissable prop ([efa39bfb4a](https://github.com/migrationsverket/midas/commit/efa39bfb4a))
- **components, tag:** typos ([18ff479ba3](https://github.com/migrationsverket/midas/commit/18ff479ba3))

### 🧱 Updated Dependencies

- Updated theme to 3.11.0

## 17.1.0 (2026-02-18)

### 🚀 Features

- **components, combobox:** add new prop listBoxProps ([#1061](https://github.com/migrationsverket/midas/pull/1061))

### 🧪 Tests updated

- **components:** setup custom render wrapper ([527bc0edf4](https://github.com/migrationsverket/midas/commit/527bc0edf4))
- **components:** make browser tests pass in headed Playwright mode ([22e76b8727](https://github.com/migrationsverket/midas/commit/22e76b8727))

## 17.0.2 (2026-02-17)

### 🩹 Fixes

- **components, textfield:** add hover color to password button ([3f2f21971a](https://github.com/migrationsverket/midas/commit/3f2f21971a))

## 17.0.1 (2026-02-16)

### 🩹 Fixes

- **components,datepicker:** fix calendar icon btn placement in firefox ([1107d2aeea](https://github.com/migrationsverket/midas/commit/1107d2aeea))

# 17.0.0 (2026-02-16)

### 🚀 Features

- **components, select, combobox:** extend type for sections ([1c964f7b40](https://github.com/migrationsverket/midas/commit/1c964f7b40))

### 📖 Documentation changes

- release notes for v17.0.0 ([18f6b788a5](https://github.com/migrationsverket/midas/commit/18f6b788a5))

## 16.8.6 (2026-02-16)

### 🧱 Updated Dependencies

- Updated theme to 3.10.8

## 16.8.5 (2026-02-16)

### 🩹 Fixes

- **components,toast:** rewrite storybook stories and remove fictional priority API ([89e6a160f7](https://github.com/migrationsverket/midas/commit/89e6a160f7))

### 🧪 Tests updated

- **components,toast:** update tests to match rewritten stories ([3a33d26ef3](https://github.com/migrationsverket/midas/commit/3a33d26ef3))

## 16.8.4 (2026-02-16)

### 🧱 Updated Dependencies

- Updated theme to 3.10.7

## 16.8.3 (2026-02-12)

### 🩹 Fixes

- **components,toast:** add focus-visible to toast region ([0eae529892](https://github.com/migrationsverket/midas/commit/0eae529892))

### 🔧 Maintenance

- **components,menu:** deprecate `MenuItemObject` ([95b5ef21c1](https://github.com/migrationsverket/midas/commit/95b5ef21c1))

## 16.8.2 (2026-02-07)

### 🏭 Refactoring

- **components, breadcrumbs:** remove redundant type ([103ea3a91f](https://github.com/migrationsverket/midas/commit/103ea3a91f))
- **components,breadcrumbs:** use isCurrent prop to render separator ([9319d4c7ac](https://github.com/migrationsverket/midas/commit/9319d4c7ac))

## 16.8.1 (2026-02-06)

### 🚀 Features

- **layout:** add boilerplate components ([ab85d70f46](https://github.com/migrationsverket/midas/commit/ab85d70f46))

## 16.8.0 (2026-02-06)

### 🚀 Features

- **components, layout:** add click-event for sidebar links ([#1040](https://github.com/migrationsverket/midas/pull/1040))

## 16.7.1 (2026-02-05)

### 🔧 Maintenance

- add version export, add e2e version confirmation ([0215e0591c](https://github.com/migrationsverket/midas/commit/0215e0591c))

### 🧪 Tests updated

- add e2e next project ([#1034](https://github.com/migrationsverket/midas/pull/1034))

### 🧱 Updated Dependencies

- Updated theme to 3.10.6

## 16.7.0 (2026-02-05)

### 🚀 Features

- **components, breadcrumbs:** refactor breadcrumbs into separate components ([cdf22d5ff3](https://github.com/migrationsverket/midas/commit/cdf22d5ff3))

### 📖 Documentation changes

- **breadcrumbs:** update story ([50ea1c6692](https://github.com/migrationsverket/midas/commit/50ea1c6692))

### 🔧 Maintenance

- **components,breadcrumbs:** remove unnecessary exports ([12954b4cac](https://github.com/migrationsverket/midas/commit/12954b4cac))
- **breadcrumbs:** remove generic constraint ([bea4f078fd](https://github.com/migrationsverket/midas/commit/bea4f078fd))
- **breadcrumbs:** change semver in deprecation comment ([cac24ef9fc](https://github.com/migrationsverket/midas/commit/cac24ef9fc))

### 🧪 Tests updated

- **components, breadcrumbs:** change locator to getByRole ([b7122715a4](https://github.com/migrationsverket/midas/commit/b7122715a4))

### 🧱 Updated Dependencies

- Updated theme to 3.10.5

## 16.6.5 (2026-02-04)

### 🧱 Updated Dependencies

- Updated theme to 3.10.4

## 16.6.4 (2026-02-02)

### 🔧 Maintenance

- **components, layout:** revert refactor and bypass linter ([829a2e1274](https://github.com/migrationsverket/midas/commit/829a2e1274))
- **deps:** update eslint-plugin-react-hooks to latest ([04d26d69ac](https://github.com/migrationsverket/midas/commit/04d26d69ac))

### 🧱 Updated Dependencies

- Updated theme to 3.10.3

## 16.6.3 (2026-01-30)

### 🩹 Fixes

- **components:** revert pure css modules comments ([ec0ab554dc](https://github.com/migrationsverket/midas/commit/ec0ab554dc))

### 🔙 Rollback changes

- **components:** Revert "chore(components): install postcss-modules-local-by-default" ([101cac9975](https://github.com/migrationsverket/midas/commit/101cac9975))

### 🧱 Updated Dependencies

- Updated theme to 3.10.2

## 16.6.2 (2026-01-30)

### 🩹 Fixes

- **components,select:** rotate chevron icon when select is open ([cfdf842027](https://github.com/migrationsverket/midas/commit/cfdf842027))

## 16.6.1 (2026-01-30)

### 🩹 Fixes

- **components, legacy-select:** remove global CSS ([7a5833681d](https://github.com/migrationsverket/midas/commit/7a5833681d))
- **components, grid:** remove global CSS ([61062eef7f](https://github.com/migrationsverket/midas/commit/61062eef7f))
- **components, text:** remove global CSS ([b68e989094](https://github.com/migrationsverket/midas/commit/b68e989094))

### 🔧 Maintenance

- **components:** allow global CSS ([6be43d3dce](https://github.com/migrationsverket/midas/commit/6be43d3dce))
- **components, toast:** allow global CSS ([9d7a2103af](https://github.com/migrationsverket/midas/commit/9d7a2103af))
- **components:** install postcss-modules-local-by-default ([ebc84f65b5](https://github.com/migrationsverket/midas/commit/ebc84f65b5))

### 🧱 Updated Dependencies

- Updated theme to 3.10.1

## 16.6.0 (2026-01-29)

### 🚀 Features

- **components, tooltip:** increase font size ([a1baf17d44](https://github.com/migrationsverket/midas/commit/a1baf17d44))

### 🩹 Fixes

- **components, tooltip:** make use of CSS variables ([b10fe08cd9](https://github.com/migrationsverket/midas/commit/b10fe08cd9))

## 16.5.5 (2026-01-29)

### 🩹 Fixes

- **components, date-picker:** adjust icon button height ([67c95768db](https://github.com/migrationsverket/midas/commit/67c95768db))

### 🔧 Maintenance

- stylelint ignore dist files ([6288a30bd5](https://github.com/migrationsverket/midas/commit/6288a30bd5))

## 16.5.4 (2026-01-29)

### 🩹 Fixes

- **components, select:** change horizontal padding ([#1025](https://github.com/migrationsverket/midas/pull/1025))

### 🧪 Tests updated

- **components, toast:** add component tests ([86f0fd5363](https://github.com/migrationsverket/midas/commit/86f0fd5363))
- **components, popover:** add component tests ([e754520aaf](https://github.com/migrationsverket/midas/commit/e754520aaf))
- **components, link:** add component tests ([ee02374de4](https://github.com/migrationsverket/midas/commit/ee02374de4))
- **components, grid:** add component tests ([6f75da4a5c](https://github.com/migrationsverket/midas/commit/6f75da4a5c))

## 16.5.3 (2026-01-28)

### 🩹 Fixes

- **components,date-field, date-picker:** set invalid border and box-shadow to 2px ([0f3f9936db](https://github.com/migrationsverket/midas/commit/0f3f9936db))

### 🏭 Refactoring

- **components:** use tokens for invalid box-shadow ([4c7c46eb4d](https://github.com/migrationsverket/midas/commit/4c7c46eb4d))

### 🧱 Updated Dependencies

- Updated theme to 3.10.0

## 16.5.2 (2026-01-28)

### 🧱 Updated Dependencies

- Updated theme to 3.9.6

## 16.5.1 (2026-01-23)

### 🧱 Updated Dependencies

- Updated theme to 3.9.5

## 16.5.0 (2026-01-23)

### 🚀 Features

- **components, button:** enable context props ([733668775a](https://github.com/migrationsverket/midas/commit/733668775a))

### 🩹 Fixes

- **components, date-picker:** remove focus indicator for parent element ([e97917f674](https://github.com/migrationsverket/midas/commit/e97917f674))
- **components, date-field:** update styles for clear button ([194d0d1901](https://github.com/migrationsverket/midas/commit/194d0d1901))
- **components, date-picker:** update styles for icon buttons ([3a8b469747](https://github.com/migrationsverket/midas/commit/3a8b469747))

## 16.4.3 (2026-01-20)

### 🚀 Features

- **test-utils:** add tool for common test utils ([eb2df9b414](https://github.com/migrationsverket/midas/commit/eb2df9b414))

### 🩹 Fixes

- **components, accordion:** rename types ([2f9f64de2f](https://github.com/migrationsverket/midas/commit/2f9f64de2f))

### 🧪 Tests updated

- **components:** update failing tests after data change ([ec21833a37](https://github.com/migrationsverket/midas/commit/ec21833a37))

## 16.4.2 (2026-01-19)

### 🩹 Fixes

- **components, accordion:** adjust padding of uncontained content container ([0134e1a054](https://github.com/migrationsverket/midas/commit/0134e1a054))

## 16.4.1 (2026-01-16)

### 🧪 Tests updated

- **textfield:** rename file ([8287e354be](https://github.com/migrationsverket/midas/commit/8287e354be))
- replace jest with vitest ([6d8ca7deb3](https://github.com/migrationsverket/midas/commit/6d8ca7deb3))
- move new tests into component folder ([306aaaa4f5](https://github.com/migrationsverket/midas/commit/306aaaa4f5))
- **Table:** skip a11y tests for slow virtualized table ([a6055b5c91](https://github.com/migrationsverket/midas/commit/a6055b5c91))
- move tests and stories to component folders ([967763f723](https://github.com/migrationsverket/midas/commit/967763f723))

## 16.4.0 (2026-01-15)

### 🚀 Features

- **components, date-field, date-picker, search-field:** add clear button ([#995](https://github.com/migrationsverket/midas/pull/995))

## 16.3.3 (2026-01-14)

### 🧱 Updated Dependencies

- Updated theme to 3.9.4

## 16.3.2 (2026-01-13)

### 🩹 Fixes

- **components, combobox:** adjust popover position to show focus indicator ([a5be26d3ab](https://github.com/migrationsverket/midas/commit/a5be26d3ab))
- **components, combobox:** add focus indicator for mouse interaction ([6cc9a07dc0](https://github.com/migrationsverket/midas/commit/6cc9a07dc0))

## 16.3.1 (2026-01-13)

### 🚀 Features

- **table-styles:** add pagination component ([#978](https://github.com/migrationsverket/midas/pull/978))

## 16.3.0 (2026-01-13)

### 🚀 Features

- **components:** add displayName to forwardRef components" ([474d161db5](https://github.com/migrationsverket/midas/commit/474d161db5))

### 🔙 Rollback changes

- Revert "refactor: remove React.forwardRef" ([c4f26cd721](https://github.com/migrationsverket/midas/commit/c4f26cd721))

## 16.2.5 (2026-01-09)

### 🏭 Refactoring

- **components:** remove React.FC wrapper ([4f156ecf45](https://github.com/migrationsverket/midas/commit/4f156ecf45))
- remove React.forwardRef ([977fc0260b](https://github.com/migrationsverket/midas/commit/977fc0260b))

### 🔧 Maintenance

- accept all shapes of external refs ([340771208d](https://github.com/migrationsverket/midas/commit/340771208d))
- revert removal of react 18 peerDeps ([8c4b059f56](https://github.com/migrationsverket/midas/commit/8c4b059f56))
- **checkbox:** assert prop types ([406798b0a1](https://github.com/migrationsverket/midas/commit/406798b0a1))
- update to react 19 ([7389cceb06](https://github.com/migrationsverket/midas/commit/7389cceb06))

## 16.2.4 (2026-01-09)

### 🩹 Fixes

- **components, layout:** adjust forced colors for active links ([2b27898722](https://github.com/migrationsverket/midas/commit/2b27898722))

## 16.2.3 (2026-01-09)

### 🩹 Fixes

- **components, layout:** show active menu item on sub pages ([#994](https://github.com/migrationsverket/midas/pull/994))

### 🧱 Updated Dependencies

- Updated theme to 3.9.3

## 16.2.2 (2026-01-09)

### 🧱 Updated Dependencies

- Updated theme to 3.9.2

## 16.2.1 (2025-12-19)

### 🧱 Updated Dependencies

- Updated theme to 3.9.1

## 16.2.0 (2025-12-18)

### 🚀 Features

- **components:** limit css animations when prefers-reduced-motion set ([ce215762f5](https://github.com/migrationsverket/midas/commit/ce215762f5))

## 16.1.0 (2025-12-18)

### 🧱 Updated Dependencies

- Updated theme to 3.9.0

# 16.0.0 (2025-12-17)

### 🚀 Features

- ⚠️ **components, spinner:** remove deprecated prop "isOnColor" ([7141d87067](https://github.com/migrationsverket/midas/commit/7141d87067))
- ⚠️ **components, modal:** remove deprecated type "DialogProps" ([68401b15e0](https://github.com/migrationsverket/midas/commit/68401b15e0))
- ⚠️ **components, accordion:** remove deprecated prop "variant" ([5ae11869cc](https://github.com/migrationsverket/midas/commit/5ae11869cc))
- ⚠️ **components, dropdown:** remove component ([df9f54f4e7](https://github.com/migrationsverket/midas/commit/df9f54f4e7))

### 🩹 Fixes

- **components, tooltip:** change definition of children prop ([684f43ceab](https://github.com/migrationsverket/midas/commit/684f43ceab))
- **components, search-field:** allow isRequired prop ([fc671ad083](https://github.com/migrationsverket/midas/commit/fc671ad083))

### 🏭 Refactoring

- **components, toast:** remove temporary hook implementation ([580af11a1d](https://github.com/migrationsverket/midas/commit/580af11a1d))

### 🔧 Maintenance

- **components:** update deprecation comments ([f95a58a0fb](https://github.com/migrationsverket/midas/commit/f95a58a0fb))
- update RAC to latest ([bc0b5708b3](https://github.com/migrationsverket/midas/commit/bc0b5708b3))

### ⚠️ Breaking Changes

- **components, spinner:** remove deprecated prop "isOnColor" ([7141d87067](https://github.com/migrationsverket/midas/commit/7141d87067))
- **components, modal:** remove deprecated type "DialogProps" ([68401b15e0](https://github.com/migrationsverket/midas/commit/68401b15e0))
- **components, accordion:** remove deprecated prop "variant" ([5ae11869cc](https://github.com/migrationsverket/midas/commit/5ae11869cc))
- **components, dropdown:** remove component ([df9f54f4e7](https://github.com/migrationsverket/midas/commit/df9f54f4e7))

## 15.5.2 (2025-12-12)

### 🩹 Fixes

- **components, popover:** change caret size ([#981](https://github.com/migrationsverket/midas/pull/981))

## 15.5.1 (2025-12-12)

### 🧱 Updated Dependencies

- Updated theme to 3.8.1

## 15.5.0 (2025-12-11)

### 🚀 Features

- **components, accordion:** add an aria-label to the status icon ([e2f126366e](https://github.com/migrationsverket/midas/commit/e2f126366e))

### 🏭 Refactoring

- **components:** create a common component for status icons ([be6b2480f7](https://github.com/migrationsverket/midas/commit/be6b2480f7))

## 15.4.1 (2025-12-10)

### 🩹 Fixes

- **components:** externalize dependecies ([5e95894058](https://github.com/migrationsverket/midas/commit/5e95894058))

## 15.4.0 (2025-12-08)

### 🚀 Features

- **components, text:** use prop size to determine size, slot to determine style ([d6e37c59b0](https://github.com/migrationsverket/midas/commit/d6e37c59b0))
- **components, text:** override body-styles for text variant when description slot is used ([c26ebe89be](https://github.com/migrationsverket/midas/commit/c26ebe89be))
- **components, text:** add new variants for text-size, deprecate old ones - Added bodySmall, body, descriptionSmall - Updated values and styles to match new variants - Deprecate old variants ([4d3e9ae227](https://github.com/migrationsverket/midas/commit/4d3e9ae227))

### 🧱 Updated Dependencies

- Updated theme to 3.8.0

## 15.3.4 (2025-12-08)

### 🧱 Updated Dependencies

- Updated theme to 3.7.1

## 15.3.3 (2025-12-05)

### 🧱 Updated Dependencies

- Updated theme to 3.7.0

## 15.3.2 (2025-12-05)

### 🏭 Refactoring

- **components, tabs:** simplify css nested selectors ([7c2ced9246](https://github.com/migrationsverket/midas/commit/7c2ced9246))

## 15.3.1 (2025-12-05)

### 🧱 Updated Dependencies

- Updated theme to 3.6.1

## 15.3.0 (2025-12-04)

### 🚀 Features

- **components, tabs:** add contained style ([805b8a56e0](https://github.com/migrationsverket/midas/commit/805b8a56e0))
- **components, layout:** increase z-index of sidebar ([b80b17af56](https://github.com/migrationsverket/midas/commit/b80b17af56))
- **components, table:** lower sort button opacity on hover ([75ada7c4c8](https://github.com/migrationsverket/midas/commit/75ada7c4c8))
- **components, table:** set correct icons for sorting ([b35ef9a7c3](https://github.com/migrationsverket/midas/commit/b35ef9a7c3))

### 🩹 Fixes

- **components, calendar:** align date vertically using flex ([f7627207a5](https://github.com/migrationsverket/midas/commit/f7627207a5))

### 🏭 Refactoring

- **components:** put the aria chunks with the other chunks ([dd51d8169c](https://github.com/migrationsverket/midas/commit/dd51d8169c))
- **components:** optimize build structure ([b67a7734e2](https://github.com/migrationsverket/midas/commit/b67a7734e2))

### 🔧 Maintenance

- remove duplicates in package.json ([d86447f0b0](https://github.com/migrationsverket/midas/commit/d86447f0b0))
- fix imports from individual components ([8439fc47d4](https://github.com/migrationsverket/midas/commit/8439fc47d4))

### 🧱 Updated Dependencies

- Updated theme to 3.6.0

## 15.2.17 (2025-12-03)

### 🩹 Fixes

- **components, calendar:** remove custom todays date comparison ([23e9126bab](https://github.com/migrationsverket/midas/commit/23e9126bab))

### 🏭 Refactoring

- **components, calendar:** sync Calendar and RangeCalendar implementations ([3b397f99ae](https://github.com/migrationsverket/midas/commit/3b397f99ae))

## 15.2.16 (2025-12-01)

### 🧱 Updated Dependencies

- Updated theme to 3.5.0

## 15.2.15 (2025-11-25)

### 🚀 Features

- **calendar:** change focus styles for start/end range ([1b28159515](https://github.com/migrationsverket/midas/commit/1b28159515))
- **calendar:** change in-range styles to top-bottom border ([f7e604461a](https://github.com/migrationsverket/midas/commit/f7e604461a))

## 15.2.14 (2025-11-24)

### 🩹 Fixes

- **select:** fix flying popover animation bug ([c15412f354](https://github.com/migrationsverket/midas/commit/c15412f354))

## 15.2.13 (2025-11-21)

### 🩹 Fixes

- **accordion:** remove z-index ([09d96ce3ee](https://github.com/migrationsverket/midas/commit/09d96ce3ee))

### 🔧 Maintenance

- **components:** update storybook link in README.md ([498c57be64](https://github.com/migrationsverket/midas/commit/498c57be64))

## 15.2.12 (2025-11-18)

### 🚀 Features

- **button:** add spinner to pending buttons ([a876074bac](https://github.com/migrationsverket/midas/commit/a876074bac))

## 15.2.11 (2025-11-18)

### 🚀 Features

- **table:** set correct striped colors for virtualized table ([2750446687](https://github.com/migrationsverket/midas/commit/2750446687))
- **table:** move row border from top -> bottom, flip striped row colors ([14a178bb6c](https://github.com/migrationsverket/midas/commit/14a178bb6c))
- **table:** remove background from rows ([67e3825829](https://github.com/migrationsverket/midas/commit/67e3825829))

### 🔧 Maintenance

- add dependency config for stylelint target ([4bca048372](https://github.com/migrationsverket/midas/commit/4bca048372))

## 15.2.10 (2025-11-18)

### 🧱 Updated Dependencies

- Updated theme to 3.4.1

## 15.2.9 (2025-11-17)

### 🧱 Updated Dependencies

- Updated theme to 3.4.0

## 15.2.8 (2025-11-14)

### 🧱 Updated Dependencies

- Updated theme to 3.3.0

## 15.2.7 (2025-11-14)

### 🩹 Fixes

- **select:** remove selection indicators in legacy select ([49e1ad52a0](https://github.com/migrationsverket/midas/commit/49e1ad52a0))

## 15.2.6 (2025-11-12)

### 🩹 Fixes

- **text-area, text-field:** explicitly set text color ([9c05a9bd14](https://github.com/migrationsverket/midas/commit/9c05a9bd14))

## 15.2.5 (2025-11-12)

### 🩹 Fixes

- **select:** prevent unexpected sizing when select is in a flex container ([07cca197a5](https://github.com/migrationsverket/midas/commit/07cca197a5))

## 15.2.4 (2025-11-11)

### 🚀 Features

- **skeleton:** tweak size/space to match textfield cmp ([6e2fce81f4](https://github.com/migrationsverket/midas/commit/6e2fce81f4))
- **skeleton:** use type `Size` for form variant ([4d4bf6424e](https://github.com/migrationsverket/midas/commit/4d4bf6424e))
- **skeleton:** add form variant ([f77655c09e](https://github.com/migrationsverket/midas/commit/f77655c09e))

### 🧪 Tests updated

- **skeleton:** fix test syntax and location for skeleton form tests ([86573b9647](https://github.com/migrationsverket/midas/commit/86573b9647))

## 15.2.3 (2025-11-11)

### 🩹 Fixes

- **textfield:** honor min and max for number fields ([8791661e57](https://github.com/migrationsverket/midas/commit/8791661e57))

## 15.2.2 (2025-11-11)

### 🔧 Maintenance

- **date-picker:** change complex css selector ([6ea5c10517](https://github.com/migrationsverket/midas/commit/6ea5c10517))
- **date-picker:** change complex css selector ([3442d959ec](https://github.com/migrationsverket/midas/commit/3442d959ec))

## 15.2.1 (2025-11-10)

### 🩹 Fixes

- **combobox:** use common ListBox component ([9bd9854d92](https://github.com/migrationsverket/midas/commit/9bd9854d92))
- **select:** deprecate legacy component and types ([7230bef1be](https://github.com/migrationsverket/midas/commit/7230bef1be))
- **list-box:** deprecate custom item and section types ([e5a415eb03](https://github.com/migrationsverket/midas/commit/e5a415eb03))

## 15.2.0 (2025-11-07)

### 🚀 Features

- **label:** add styling for read-only state ([9422f77547](https://github.com/migrationsverket/midas/commit/9422f77547))
- **text:** add styling for read-only state ([76d1f9c655](https://github.com/migrationsverket/midas/commit/76d1f9c655))
- **calendar:** add styling for read-only state ([53dadfad5c](https://github.com/migrationsverket/midas/commit/53dadfad5c))
- **date-picker:** add styling for read-only state ([d9d3856259](https://github.com/migrationsverket/midas/commit/d9d3856259))
- **date-field:** add styling for read-only state ([9cdfb7b8cc](https://github.com/migrationsverket/midas/commit/9cdfb7b8cc))
- **checkbox:** add styling for read-only state ([fc34e942be](https://github.com/migrationsverket/midas/commit/fc34e942be))
- **radio:** add styling for read-only state ([bb69e7e7ac](https://github.com/migrationsverket/midas/commit/bb69e7e7ac))
- **combobox:** add styling for read-only state ([65fe61058d](https://github.com/migrationsverket/midas/commit/65fe61058d))
- **textfield:** add styling for read-only state ([a25bce820a](https://github.com/migrationsverket/midas/commit/a25bce820a))

### 🩹 Fixes

- **checkbox:** set correct indeterminate icon and refactor styles ([baf09f4d11](https://github.com/migrationsverket/midas/commit/baf09f4d11))

### 🏭 Refactoring

- **textfield:** move data attributes from template to css ([387113c52d](https://github.com/migrationsverket/midas/commit/387113c52d))
- **date-field:** move data attributes from template to css ([3ad82fb182](https://github.com/migrationsverket/midas/commit/3ad82fb182))

### 🔧 Maintenance

- **theme:** revert read-only border color token (same as subtle) ([c42f60935b](https://github.com/migrationsverket/midas/commit/c42f60935b))

### 🧪 Tests updated

- update baseline snapshots ([015a9af328](https://github.com/migrationsverket/midas/commit/015a9af328))

### 🧱 Updated Dependencies

- Updated theme to 3.2.0

## 15.1.3 (2025-11-06)

### 🩹 Fixes

- **list-box:** add breaks for long words ([ee353f7654](https://github.com/migrationsverket/midas/commit/ee353f7654))

## 15.1.2 (2025-11-06)

### 🩹 Fixes

- **label:** remove unused global css ([4dccf5ce7f](https://github.com/migrationsverket/midas/commit/4dccf5ce7f))
- **textfield:** adjust text color in disabled mode ([2790ec6752](https://github.com/migrationsverket/midas/commit/2790ec6752))
- **combobox:** adjust text color in disabled mode ([88027e5b4a](https://github.com/migrationsverket/midas/commit/88027e5b4a))

## 15.1.1 (2025-10-30)

### 🩹 Fixes

- **list-box:** adjust selected styling for listBoxItem ([#901](https://github.com/migrationsverket/midas/pull/901))

## 15.1.0 (2025-10-30)

### 🚀 Features

- **accordion:** add size prop ([#896](https://github.com/migrationsverket/midas/pull/896))

# 15.0.0 (2025-10-28)

### 🚀 Features

- ⚠️ **select:** replace custom select with new RAC based select
- **select:** use midas popover
- **select:** update type imports
- **select:** add sections
- **select:** boilerplate for RAC select implementation

### 🩹 Fixes

- **select:** adjust selectAll styling
- **list-box:** adjust section header styling
- **list-box:** loosen type definitions
- **list-box:** adjust vertical padding
- **tag:** add visible keyboard focus for all tags
- **field-error:** remove margin from aria hidden siblings

### ⚠️ Breaking Changes

- ⚠️ **select:** replace custom select with new RAC based select

## 14.1.0 (2025-10-27)

### 🚀 Features

- **spinner:** color defaults to icon-tertiary, deprecate `isOnColor` ([68108dfea0](https://github.com/migrationsverket/midas/commit/68108dfea0))
- **accordion:** add panel animation support for non-chrome browsers ([1a00da2ddc](https://github.com/migrationsverket/midas/commit/1a00da2ddc))

### 🩹 Fixes

- **textfield:** omit duplicate prop definitions ([d19e6e3ad0](https://github.com/migrationsverket/midas/commit/d19e6e3ad0))
- **calendar:** set correct styles for days outside month ([61b9958ad6](https://github.com/migrationsverket/midas/commit/61b9958ad6))
- **tabs:** fix displaying horizontal/vertical tabs ([55507b2ed2](https://github.com/migrationsverket/midas/commit/55507b2ed2))

### 📖 Documentation changes

- **spinner:** update spinner docs with new props ([6ffbcabf1e](https://github.com/migrationsverket/midas/commit/6ffbcabf1e))

### 🔧 Maintenance

- **select:** utilize RAC multi select types ([06f9720a99](https://github.com/migrationsverket/midas/commit/06f9720a99))
- **deps:** update react-aria-components and react-stately ([a0d8b0bd63](https://github.com/migrationsverket/midas/commit/a0d8b0bd63))

### 🧱 Updated Dependencies

- Updated theme to 3.1.1

# 14.0.0 (2025-10-10)

### 🚀 Features

- ⚠️ **theme:** change plural to singular for transition tokens ([e54e1b9631](https://github.com/migrationsverket/midas/commit/e54e1b9631))
- **button:** expand :not condition for pressed state background ([47c6784cbf](https://github.com/migrationsverket/midas/commit/47c6784cbf))
- **button:** disable background change when button pressed && aria-expanded ([1a9b930509](https://github.com/migrationsverket/midas/commit/1a9b930509))
- **heading:** add a new flag for using built in margin ([3df0389120](https://github.com/migrationsverket/midas/commit/3df0389120))
- **modal:** add option to hide close button in header ([5e7b2c59d6](https://github.com/migrationsverket/midas/commit/5e7b2c59d6))
- **modal:** add support for custom className ([#842](https://github.com/migrationsverket/midas/pull/842))

### 🩹 Fixes

- style fixes for forced colors mode ([caca6865c0](https://github.com/migrationsverket/midas/commit/caca6865c0))
- **info-banner:** prevent double useEffect run in strict mode ([#873](https://github.com/migrationsverket/midas/pull/873))
- add clsx wrapper for react aria classname ([e07a2e84c6](https://github.com/migrationsverket/midas/commit/e07a2e84c6))
- **modal:** accept controlled open state props ([7cd6ff0175](https://github.com/migrationsverket/midas/commit/7cd6ff0175))
- **progress-bar:** expose single valueLabels for screen readers ([#852](https://github.com/migrationsverket/midas/pull/852))
- **accordion-item:** fix keyboard-focus/animation/hover bug in accordion-item ([a3663f64bb](https://github.com/migrationsverket/midas/commit/a3663f64bb))
- **accordion:** increase specificity for button css ([e2e9c75914](https://github.com/migrationsverket/midas/commit/e2e9c75914))

### 🔧 Maintenance

- break out storybook ([1746df3356](https://github.com/migrationsverket/midas/commit/1746df3356))

### ⚠️ Breaking Changes

- **theme:** transition tokens are now named without plural `s` and uses DTCG object style instead of arbitrary string

### 🧱 Updated Dependencies

- Updated theme to 3.1.0

## 13.0.1 (2025-09-26)

### 🩹 Fixes

- **menu:** add MenuTrigger export ([8107c24780](https://github.com/migrationsverket/midas/commit/8107c24780))
- **popover:** correct sizing for popover ([866f053f92](https://github.com/migrationsverket/midas/commit/866f053f92))
- **popover:** prevent line breaks too early ([08f365de66](https://github.com/migrationsverket/midas/commit/08f365de66))

### 🧪 Tests updated

- **integration:** setup verdaccio ([2ad7589f12](https://github.com/migrationsverket/midas/commit/2ad7589f12))

### 🧱 Updated Dependencies

- Updated theme to 3.0.1

# 13.0.0 (2025-09-23)

### 🚀 Features

- **components:** change feedback-status icon color to --midas-icon-primary ([a92b43b16b](https://github.com/migrationsverket/midas/commit/a92b43b16b))
- ⚠️ **components-theme:** add new default css export ([60df9c5b0c](https://github.com/migrationsverket/midas/commit/60df9c5b0c))

### 🩹 Fixes

- **textfield:** add native attributes to textfield and textarea ([b66f66e0c2](https://github.com/migrationsverket/midas/commit/b66f66e0c2))
- **table:** use correct background color for row ([11ba3df094](https://github.com/migrationsverket/midas/commit/11ba3df094))
- **layout:** remove hash from main role querySelector ([1de02a1daf](https://github.com/migrationsverket/midas/commit/1de02a1daf))

### 🏭 Refactoring

- remove theme from components project completely, rely on theme package ([5616f8ecc2](https://github.com/migrationsverket/midas/commit/5616f8ecc2))

### 📖 Documentation changes

- add an unreleased indicator in the header ([a531105b18](https://github.com/migrationsverket/midas/commit/a531105b18))

### 🔧 Maintenance

- split global.css into fonts.css and color-scheme.css ([4597020286](https://github.com/migrationsverket/midas/commit/4597020286))
- **components:** remove reference to missing plugin ([8afb0b77d7](https://github.com/migrationsverket/midas/commit/8afb0b77d7))
- **theme:** rename imported variables ([1f33edb0a8](https://github.com/migrationsverket/midas/commit/1f33edb0a8))
- **theme:** revert removal of css ([32fd9c10f6](https://github.com/migrationsverket/midas/commit/32fd9c10f6))
- fix jest module name mapper for theme project ([67ab292b9b](https://github.com/migrationsverket/midas/commit/67ab292b9b))
- temporary fix on named module imports in preview.tsx ([4ef7584195](https://github.com/migrationsverket/midas/commit/4ef7584195))
- fix component unused variables ([86456c1412](https://github.com/migrationsverket/midas/commit/86456c1412))
- fix stylelint references ([0772ed273e](https://github.com/migrationsverket/midas/commit/0772ed273e))
- **storybook:** refactor theme imports to point to theme package ([3410f92902](https://github.com/migrationsverket/midas/commit/3410f92902))
- buildable docs version ([b25c77fdf3](https://github.com/migrationsverket/midas/commit/b25c77fdf3))

### ⚠️ Breaking Changes

- **components-theme:** Default styles are now accessible from `import '@midas-ds/components/default.css'` or via the `@midas-ds/theme` package.

### 🧱 Updated Dependencies

- Updated theme to 3.0.0

## 12.1.1 (2025-09-12)

### 🩹 Fixes

- **modal:** remove modal enter animation ([929648ac35](https://github.com/migrationsverket/midas/commit/929648ac35))

### 💅 Refactors

- **components:** replace `@values` import with hard-coded values for all components ([417bab504b](https://github.com/migrationsverket/midas/commit/417bab504b))

### 🔧 Maintenance

- **components:** stylelint fixing and remove unused css ([b697a7d237](https://github.com/migrationsverket/midas/commit/b697a7d237))
- **theme:** sync tokens with components lib ([30c3df9190](https://github.com/migrationsverket/midas/commit/30c3df9190))
- **components:** remove irrelevant token script from project.json [nx] ([f640ca601c](https://github.com/migrationsverket/midas/commit/f640ca601c))
- setup theme package to export correct variables and tokens ([f71900e8e9](https://github.com/migrationsverket/midas/commit/f71900e8e9))

## 12.1.0 (2025-09-10)

### 🚀 Features

- **menu:** new Menu component ([#744](https://github.com/migrationsverket/midas/pull/744))
- **combobox:** add loading indicator ([#772](https://github.com/migrationsverket/midas/pull/772), [#712](https://github.com/migrationsverket/midas/issues/712))

### 🩹 Fixes

- repair broken tokens ([e905bbf788](https://github.com/migrationsverket/midas/commit/e905bbf788))
- **select:** minor screen reader announcement bugs ([#775](https://github.com/migrationsverket/midas/pull/775))
- **accordion:** add margin for focus indicator ([#780](https://github.com/migrationsverket/midas/pull/780))
- broken tokens ([#782](https://github.com/migrationsverket/midas/pull/782))
- **layout:** add basepath to active link comparison ([4dec0a45ef](https://github.com/migrationsverket/midas/commit/4dec0a45ef))
- **badge:** change background color in dark mode ([f40f2dad67](https://github.com/migrationsverket/midas/commit/f40f2dad67))
- **select:** add aria label to checkbox ([e6cb387a7f](https://github.com/migrationsverket/midas/commit/e6cb387a7f))
- **components:** export missing listbox types from component lib ([1f06b98610](https://github.com/migrationsverket/midas/commit/1f06b98610))
- **textfield:** remove duplicate props spreading ([#769](https://github.com/migrationsverket/midas/pull/769))
- **textfield:** make textarea resizable and remove size from controls storybook ([6d04e25308](https://github.com/migrationsverket/midas/commit/6d04e25308))

### 💅 Refactors

- rename variables in \*.module.css ([42329bde56](https://github.com/migrationsverket/midas/commit/42329bde56))
- Migrate CSS custom properties from tokens.css to theme.css ([8a21fe5783](https://github.com/migrationsverket/midas/commit/8a21fe5783))

### 📖 Documentation changes

- update tokens page with headers and remove tokens from list that are only refs ([ded9bfa8c7](https://github.com/migrationsverket/midas/commit/ded9bfa8c7))

### 🔧 Maintenance

- **deps:** bump vite in the npm_and_yarn group across 1 directory ([7758e60274](https://github.com/migrationsverket/midas/commit/7758e60274))
- add css variable linting ([c39e488881](https://github.com/migrationsverket/midas/commit/c39e488881))
- add dummy comment ([0c12e51cec](https://github.com/migrationsverket/midas/commit/0c12e51cec))
- move sd config into components package ([4e61ffb05b](https://github.com/migrationsverket/midas/commit/4e61ffb05b))
- replace rgba() with hex color ([c03b3a7737](https://github.com/migrationsverket/midas/commit/c03b3a7737))
- set proper object relationship `white: {base: {$value: ...` ([a60bd1643e](https://github.com/migrationsverket/midas/commit/a60bd1643e))
- add comments to deprecations in tokens.ts ([1adf6a5ffa](https://github.com/migrationsverket/midas/commit/1adf6a5ffa))
- fix incorrect color generation for nested light-dark ([83b80912f9](https://github.com/migrationsverket/midas/commit/83b80912f9))
- deprecate tokens.ts and add a warning text to relevant docs ([3025708cc3](https://github.com/migrationsverket/midas/commit/3025708cc3))
- fix additional `base` variables ([f698b08f8f](https://github.com/migrationsverket/midas/commit/f698b08f8f))
- replace `@` with `base`, additional cleanup ([2c6bf1e35a](https://github.com/migrationsverket/midas/commit/2c6bf1e35a))
- correct badge style fixes ([dc8555d733](https://github.com/migrationsverket/midas/commit/dc8555d733))
- update new badge colors ([f287e78fab](https://github.com/migrationsverket/midas/commit/f287e78fab))
- add types to generated tokens ([ba3749bd68](https://github.com/migrationsverket/midas/commit/ba3749bd68))
- temporarily allow js to get a successful build ([2615fe4c40](https://github.com/migrationsverket/midas/commit/2615fe4c40))
- ignore variables.css in stylelint ([859dbfbd75](https://github.com/migrationsverket/midas/commit/859dbfbd75))
- start working on docs ([551e825e38](https://github.com/migrationsverket/midas/commit/551e825e38))
- clean and update style dictionary script ([4a9423ddb6](https://github.com/migrationsverket/midas/commit/4a9423ddb6))
- remove theme.css generator ([75adb9e1d5](https://github.com/migrationsverket/midas/commit/75adb9e1d5))
- rename custom css properties ([aa3eddcef9](https://github.com/migrationsverket/midas/commit/aa3eddcef9))
- update sd build script ([0b9eb9955e](https://github.com/migrationsverket/midas/commit/0b9eb9955e))
- add basic config and json input for style dictionary ([6af3212a6a](https://github.com/migrationsverket/midas/commit/6af3212a6a))
- **deps:** bump the npm_and_yarn group across 1 directory with 4 updates ([67b2b595a1](https://github.com/migrationsverket/midas/commit/67b2b595a1))
- relax stylelint config to allow media query syntax ([5b6955e604](https://github.com/migrationsverket/midas/commit/5b6955e604))
- remove check-values-import.js since it is no longer applicable ([f4c3ee95a4](https://github.com/migrationsverket/midas/commit/f4c3ee95a4))
- create separate storybook configs for serve and build ([642e155d8a](https://github.com/migrationsverket/midas/commit/642e155d8a))
- update dependencies ([#751](https://github.com/migrationsverket/midas/pull/751))

### 🧪 Tests updated

- **table:** add a11y test with links in a striped table ([f3cd83cee2](https://github.com/migrationsverket/midas/commit/f3cd83cee2))
- **table:** remove flaky test ([9b309c1ade](https://github.com/migrationsverket/midas/commit/9b309c1ade))
- **tag:** add textValue to mute console.warn ([d5d68e4363](https://github.com/migrationsverket/midas/commit/d5d68e4363))

# 12.0.0 (2025-08-27)

### 🚀 Features

- **info-banner:** add controlled state ([#754](https://github.com/migrationsverket/midas/pull/754))
- **modal:** change title to `h2`, remove margin and center vertically ([400b06702a](https://github.com/migrationsverket/midas/commit/400b06702a))
- **modal:** move modal title to the header ([4889b827d4](https://github.com/migrationsverket/midas/commit/4889b827d4))
- **theme:** Implement dynamic theme generation and CSS validation ([f50ee50a5b](https://github.com/migrationsverket/midas/commit/f50ee50a5b))
- ⚠️ Automate ESLint versioning and remove deprecated features ([577253d5bb](https://github.com/migrationsverket/midas/commit/577253d5bb))
- **dropdown:** add custom icon support ([6d34b3061a](https://github.com/migrationsverket/midas/commit/6d34b3061a))
- ⚠️ **components:** change feedback status icons to consistent pattern ([8075adb685](https://github.com/migrationsverket/midas/commit/8075adb685))
- **accordion:** add option to display more statuses ([3eb637fc17](https://github.com/migrationsverket/midas/commit/3eb637fc17))
- **table:** add virtualizer recipe ([#736](https://github.com/migrationsverket/midas/pull/736))

### 🩹 Fixes

- **badge:** replace label color ([cfda450f4e](https://github.com/migrationsverket/midas/commit/cfda450f4e))
- **date-picker:** remove explicit height for calendar button ([3fe21636ea](https://github.com/migrationsverket/midas/commit/3fe21636ea))

### 💅 Refactors

- extract `FeedbackStatus` type ([8396c9e628](https://github.com/migrationsverket/midas/commit/8396c9e628))

### 🔧 Maintenance

- **theme:** export css variables in theme.css from @midas-ds/components package ([f9eddbf186](https://github.com/migrationsverket/midas/commit/f9eddbf186))
- remove storybook global size control ([#749](https://github.com/migrationsverket/midas/pull/749))
- deploy docweb from dev branch ([80f58e46d2](https://github.com/migrationsverket/midas/commit/80f58e46d2))

### 🧪 Tests updated

- **button:** move interaction tests to a separate story ([9dfd1459cd](https://github.com/migrationsverket/midas/commit/9dfd1459cd))
- **link-button:** remove a11y test bypass ([a059db212a](https://github.com/migrationsverket/midas/commit/a059db212a))
- **search-field:** remove global size ([#759](https://github.com/migrationsverket/midas/pull/759))
- remove size test from button linkButton and table ([48a26e096e](https://github.com/migrationsverket/midas/commit/48a26e096e))
- **badge:** bypass a11y tests ([626ceaf98c](https://github.com/migrationsverket/midas/commit/626ceaf98c))
- **badge:** fix failing test in dark mode ([d91b690316](https://github.com/migrationsverket/midas/commit/d91b690316))
- **link-button:** bypass a11y test ([ad33fbfd58](https://github.com/migrationsverket/midas/commit/ad33fbfd58))
- emulate media in prepare test hook ([e4060227d4](https://github.com/migrationsverket/midas/commit/e4060227d4))

### ⏪ Revert

- **theme:** Revert "fix(theme): change dark mode values for danger button" ([6cb506566e](https://github.com/migrationsverket/midas/commit/6cb506566e))

### ⚠️ Breaking Changes

- ⚠️ Automate ESLint versioning and remove deprecated features ([577253d5bb](https://github.com/migrationsverket/midas/commit/577253d5bb))
- **components:** when using `type` (`'success'|'info'|'warning'|'important'`) the string `default` is

## 11.2.0 (2025-08-14)

### 🚀 Features

- **listbox:** set `font-size` to 14px and set darkmode colors [run-chromatic] ([0352aedaf4](https://github.com/migrationsverket/midas/commit/0352aedaf4))

### 🩹 Fixes

- **grid:** add export for GridProps type ([9ebd6168d5](https://github.com/migrationsverket/midas/commit/9ebd6168d5))
- **modal:** re-arrange component to work with nested modals and tables ([#733](https://github.com/migrationsverket/midas/pull/733))
- **date-picker:** remove custom portal element ([51f82497ae](https://github.com/migrationsverket/midas/commit/51f82497ae))

### 🔧 Maintenance

- **chromatic:** trigger chromatic on push on feature and fix branches ([39039efa1a](https://github.com/migrationsverket/midas/commit/39039efa1a))
- remove whitespace ([d56b8680b9](https://github.com/migrationsverket/midas/commit/d56b8680b9))

### 🧪 Tests updated

- **date-picker:** add test for controlled state portal bug ([4d07dd8350](https://github.com/migrationsverket/midas/commit/4d07dd8350))

### 🎨 Styles

- **layout:** remove background color ([#732](https://github.com/migrationsverket/midas/pull/732))

## 11.1.0 (2025-08-10)

### 🚀 Features

- **components:** ✨ Export custom component types and interfaces ✨ ([4a07892b73](https://github.com/migrationsverket/midas/commit/4a07892b73))

### 🩹 Fixes

- **popover:** prevent long words from breaking up ([9e4758f156](https://github.com/migrationsverket/midas/commit/9e4758f156))
- **combobox:** make popover prop optional ([cbfb176fb1](https://github.com/migrationsverket/midas/commit/cbfb176fb1))

# 11.0.0 (2025-08-06)

### 🚀 Features

- ⚠️ **file-upload:** replace FileUpload with React Aria FileTrigger ([c539f84bcc](https://github.com/migrationsverket/midas/commit/c539f84bcc))
- **theme:** add badgeBackground token ([c37972d7a6](https://github.com/migrationsverket/midas/commit/c37972d7a6))
- **badge:** replace background token ([6f3cf9d4e8](https://github.com/migrationsverket/midas/commit/6f3cf9d4e8))
- **theme:** add badge-background token ([887eead46f](https://github.com/migrationsverket/midas/commit/887eead46f))

### 🩹 Fixes

- **link:** fix issue with Link not opening in new window when target='\_blank' ([e172ec0e7c](https://github.com/migrationsverket/midas/commit/e172ec0e7c))
- **theme:** change dark mode values for danger button ([46099f843e](https://github.com/migrationsverket/midas/commit/46099f843e))
- **popover:** add overflow-wrap to prevent long string from overflowing ([35895e2d99](https://github.com/migrationsverket/midas/commit/35895e2d99))

### 🔧 Maintenance

- **deps:** bump the npm_and_yarn group across 1 directory with 4 updates ([e267f19a62](https://github.com/migrationsverket/midas/commit/e267f19a62))

### ⚠️ Breaking Changes

- **file-upload:** FileUpload is removed and replaced by FileTrigger. Aligns API exactly with React Aria

## 10.4.1 (2025-07-05)

### 🩹 Fixes

- **tag:** 📏 padding changes ([8116a667ed](https://github.com/migrationsverket/midas/commit/8116a667ed))
- **tabs:** remove list border ([9f1ac2a251](https://github.com/migrationsverket/midas/commit/9f1ac2a251))

### 🔧 Maintenance

- upgrade RAC to 1.10 + some other minor package upgrades ([71a7ab8093](https://github.com/migrationsverket/midas/commit/71a7ab8093))
- cleanup repo from unused apps and dependencies ([4cf2fc61f8](https://github.com/migrationsverket/midas/commit/4cf2fc61f8))
- remove unused test apps ([74c5f90604](https://github.com/migrationsverket/midas/commit/74c5f90604))

## 10.4.0 (2025-07-02)

### 🚀 Features

- **tabs:** refactor tabs to support declarative children structure ([#678](https://github.com/migrationsverket/midas/pull/678))

### 🩹 Fixes

- **theme:** change dark mode color on calendarBackgroundInRange ([d745cb2adf](https://github.com/migrationsverket/midas/commit/d745cb2adf))
- **calendar:** change text color token for dates in range ([1656d6d7a1](https://github.com/migrationsverket/midas/commit/1656d6d7a1))
- **checkbox:** add margin-bottom to checkboxgroup-items [run-chromatic] ([0637fd9a5d](https://github.com/migrationsverket/midas/commit/0637fd9a5d))
- **calendar:** in range states ([3b7bcd03da](https://github.com/migrationsverket/midas/commit/3b7bcd03da))
- **theme:** new tokens for calendar date states ([0f819928d0](https://github.com/migrationsverket/midas/commit/0f819928d0))
- add translations for all text strings ([#689](https://github.com/migrationsverket/midas/pull/689))
- **breadcrumbs:** 💄 accept custom className ([#683](https://github.com/migrationsverket/midas/pull/683))
- **checkbox:** 💄 accept custom className ([#684](https://github.com/migrationsverket/midas/pull/684))
- **color-scheme-switch:** 💄 accept custom className ([#685](https://github.com/migrationsverket/midas/pull/685))
- **file-upload:** 💄 accept custom className ([#686](https://github.com/migrationsverket/midas/pull/686))
- **layout:** 💄 accept custom className ([#687](https://github.com/migrationsverket/midas/pull/687))
- **radio:** 💄 accept custom className ([#688](https://github.com/migrationsverket/midas/pull/688))
- **search-field:** 💄 accept custom className ([#690](https://github.com/migrationsverket/midas/pull/690))
- **spinner:** 💄 accept custom className ([#691](https://github.com/migrationsverket/midas/pull/691))
- **toast:** 💄 accept custom className ([#692](https://github.com/migrationsverket/midas/pull/692))

### 📖 Documentation changes

- add release notes for v10.3.0 ([00264e3cec](https://github.com/migrationsverket/midas/commit/00264e3cec))

## 10.3.0 (2025-06-25)

### 🚀 Features

- **popover:** new component popover ([#672](https://github.com/migrationsverket/midas/pull/672))

### 🩹 Fixes

- **combobox:** select the previous value on click ([b2440e9d2b](https://github.com/migrationsverket/midas/commit/b2440e9d2b))

### 💅 Refactors

- ♻️ checkbox ([#640](https://github.com/migrationsverket/midas/pull/640))

### 🧪 Tests updated

- **grid:** remove a11y test bypass ([ca09acfd1c](https://github.com/migrationsverket/midas/commit/ca09acfd1c))
- opt-in for chromatic on PRs ([#675](https://github.com/migrationsverket/midas/pull/675))
- remove storybook background transiton ([a7b633dca8](https://github.com/migrationsverket/midas/commit/a7b633dca8))

## 10.2.0 (2025-06-18)

### 🚀 Features

- **theme:** new color tokens for skeleton ([#663](https://github.com/migrationsverket/midas/pull/663))
- **skeleton:** add prop for use on layer01 backgrounds ([#655](https://github.com/migrationsverket/midas/pull/655))
- **grid:** new grid v2 📏 ([#656](https://github.com/migrationsverket/midas/pull/656))
- **table:** add size prop ([6f3cc36071](https://github.com/migrationsverket/midas/commit/6f3cc36071))
- **calendar:** extend calendar with state for disabled ([#635](https://github.com/migrationsverket/midas/pull/635))

### 🩹 Fixes

- css syntax errors for media queries ([d4935c1e57](https://github.com/migrationsverket/midas/commit/d4935c1e57))
- **calendar:** change text color for day button on hover ([#651](https://github.com/migrationsverket/midas/pull/651))
- **textfield:** remove `height:100%` on wrapper ([dccd5bdd09](https://github.com/migrationsverket/midas/commit/dccd5bdd09))

### 💅 Refactors

- **field-error:** make component usable without context ([9ce07e9444](https://github.com/migrationsverket/midas/commit/9ce07e9444))

### 📖 Documentation changes

- grid improvements ([5b0db59cd0](https://github.com/migrationsverket/midas/commit/5b0db59cd0))
- new get started pages ([fc4eb7851c](https://github.com/migrationsverket/midas/commit/fc4eb7851c))
- **table:** update docs on medium size ([c70a1ff4df](https://github.com/migrationsverket/midas/commit/c70a1ff4df))
- add release notes for 10.1.1 ([154ab05ae6](https://github.com/migrationsverket/midas/commit/154ab05ae6))

### 🔧 Maintenance

- chunk bundle with rollup ([80e3b0c949](https://github.com/migrationsverket/midas/commit/80e3b0c949))
- format css ([9c9e48254f](https://github.com/migrationsverket/midas/commit/9c9e48254f))
- **components:** add command to watch for typescript errors ([aeebaffc55](https://github.com/migrationsverket/midas/commit/aeebaffc55))
- **search-field:** add column id type to story ([12a8b9af66](https://github.com/migrationsverket/midas/commit/12a8b9af66))
- **deps-dev:** bump brace-expansion ([4cdfd0e167](https://github.com/migrationsverket/midas/commit/4cdfd0e167))
- run storybook tests in pipeline temporary ([730680d696](https://github.com/migrationsverket/midas/commit/730680d696))

### 🧪 Tests updated

- **table:** add chromatic modes ([7081f8adac](https://github.com/migrationsverket/midas/commit/7081f8adac))
- **table:** await queries ([7e18645ead](https://github.com/migrationsverket/midas/commit/7e18645ead))
- **table:** test medium size prop ([073b317cc8](https://github.com/migrationsverket/midas/commit/073b317cc8))
- **calendar:** bypass a11y tests on disabled stories ([d1ce956cb5](https://github.com/migrationsverket/midas/commit/d1ce956cb5))

### 🎨 Styles

- **link-button:** change chevron icon to arrow icon ([#647](https://github.com/migrationsverket/midas/pull/647))
- **table:** adjust paddings and heights ([b84828bfd7](https://github.com/migrationsverket/midas/commit/b84828bfd7))

## 10.1.1 (2025-06-09)

### 🩹 Fixes

- **combobox:** remove label element in ListBoxSection ([#631](https://github.com/migrationsverket/midas/pull/631))
- **link:** better icon logic on links, support for external and download ([#617](https://github.com/migrationsverket/midas/pull/617))
- **date-picker:** fix height issue with button in field ([#623](https://github.com/migrationsverket/midas/pull/623))
- **link-button:** add support for medium size ([#618](https://github.com/migrationsverket/midas/pull/618))
- replace invalid token --blue-140 ([#620](https://github.com/migrationsverket/midas/pull/620))
- **combobox:** virtualize the listbox ([14745432fc](https://github.com/migrationsverket/midas/commit/14745432fc))

### 💅 Refactors

- **combobox:** add explicit id prop to sections ([57b0df3264](https://github.com/migrationsverket/midas/commit/57b0df3264))
- **select:** merge select and combobox list item types ([ed6bbf4d50](https://github.com/migrationsverket/midas/commit/ed6bbf4d50))
- **select:** separate code ([01926124ee](https://github.com/migrationsverket/midas/commit/01926124ee))
- **select:** move list item class to list box ([a3a3a6f2e1](https://github.com/migrationsverket/midas/commit/a3a3a6f2e1))
- **combobox:** extract shared listbox components ([bfe30e237e](https://github.com/migrationsverket/midas/commit/bfe30e237e))

### 📖 Documentation changes

- remove broken anchor ([e2dd1e0766](https://github.com/migrationsverket/midas/commit/e2dd1e0766))
- **release-notes:** add release notes for 10.1.0 ([a912e097bc](https://github.com/migrationsverket/midas/commit/a912e097bc))

### 🔧 Maintenance

- **docs:** update docusaurus ([64d69a5239](https://github.com/migrationsverket/midas/commit/64d69a5239))
- update test files with changed props ([fd165fa775](https://github.com/migrationsverket/midas/commit/fd165fa775))
- **deps-dev:** bump next in the npm_and_yarn group across 1 directory ([2b6d2af5e7](https://github.com/migrationsverket/midas/commit/2b6d2af5e7))
- **deps:** bump tar-fs in the npm_and_yarn group across 1 directory ([f3b185c8e6](https://github.com/migrationsverket/midas/commit/f3b185c8e6))
- test chromatic build ([8613c3cded](https://github.com/migrationsverket/midas/commit/8613c3cded))
- **link-button:** remove the story icon from the storybook ([251945d26f](https://github.com/migrationsverket/midas/commit/251945d26f))

## 10.1.0 (2025-05-23)

### 🚀 Features

- **select:** allow for option id to be string or number ([b9f31bac6b](https://github.com/migrationsverket/midas/commit/b9f31bac6b))
- **select:** use midas checkbox ([94c2cdb61d](https://github.com/migrationsverket/midas/commit/94c2cdb61d))
- **accordion:** add variant `hasBackground` ([2b429a73b3](https://github.com/migrationsverket/midas/commit/2b429a73b3))
- **accordion:** add new variant `hasBackground` ([1022bcc58a](https://github.com/migrationsverket/midas/commit/1022bcc58a))
- **tag:** add dark mode style ([408be2acb7](https://github.com/migrationsverket/midas/commit/408be2acb7))
- **tag:** add new prop ([82a0998769](https://github.com/migrationsverket/midas/commit/82a0998769))

### 🩹 Fixes

- **link-button:** add disabled styling ([143f708127](https://github.com/migrationsverket/midas/commit/143f708127))
- **radio:** remove interactions with radiogroup items outside the label and button ([0b9f197971](https://github.com/migrationsverket/midas/commit/0b9f197971))
- **skeleton:** dont overwrite className and style props ([155a8ff437](https://github.com/migrationsverket/midas/commit/155a8ff437))
- **select:** virtualize the scroll box ([523b138e17](https://github.com/migrationsverket/midas/commit/523b138e17))
- **tag:** fix the hover and fix the disabled style ([3a21642715](https://github.com/migrationsverket/midas/commit/3a21642715))
- **tag:** unset border to make button the right width/height ([769cfa8ec5](https://github.com/migrationsverket/midas/commit/769cfa8ec5))
- **tag:** change token on button hover and pressed ([0f2ff1c422](https://github.com/migrationsverket/midas/commit/0f2ff1c422))
- **tag:** fix the missing nesting selector ([87ac33ab1c](https://github.com/migrationsverket/midas/commit/87ac33ab1c))

### 💅 Refactors

- **tag:** move render function to meta data ([48d9f9b126](https://github.com/migrationsverket/midas/commit/48d9f9b126))

### 📖 Documentation changes

- control size globally in storybook + new dark mode control ([#596](https://github.com/migrationsverket/midas/pull/596))

### 🔧 Maintenance

- **deps:** update RAC ([20da285b9e](https://github.com/migrationsverket/midas/commit/20da285b9e))
- extend commitlint conventional commits config ([4daa47926d](https://github.com/migrationsverket/midas/commit/4daa47926d))
- update eslint rule to handle major versions > 9 ([ba85178773](https://github.com/migrationsverket/midas/commit/ba85178773))
- **changelog:** group and display more commit types in changelog ([d86d18ae94](https://github.com/migrationsverket/midas/commit/d86d18ae94))
- change react import statement ([efe3c867f0](https://github.com/migrationsverket/midas/commit/efe3c867f0))

# 10.0.0 (2025-05-20)

### 🚀 Features

- **tokens:** add new tokens `blue50` and `blue70`, update link colors ([d814a4c961](https://github.com/migrationsverket/midas/commit/d814a4c961))
- ⚠️ **tokens:** rename tokens `blue140` & `blue170` and add new tokens `blue110`, `blue120`, rename `purple140` to `purple110` ([b79d586d53](https://github.com/migrationsverket/midas/commit/b79d586d53))
- **table:** remove deprecation of prop `narrow` and update documentation ([4cbbb8efd9](https://github.com/migrationsverket/midas/commit/4cbbb8efd9))
- **tag:** use button size medium instead of small ([731df78796](https://github.com/migrationsverket/midas/commit/731df78796))
- **search-field:** use button size medium instead of small ([a5f6020bbd](https://github.com/migrationsverket/midas/commit/a5f6020bbd))
- **progress-bar:** use button size medium instead of small ([24dad8eb80](https://github.com/migrationsverket/midas/commit/24dad8eb80))
- **file-upload:** use button size medium instead of small ([c4351ff469](https://github.com/migrationsverket/midas/commit/c4351ff469))
- ⚠️ **skeleton:** remove deprecated props ([cf5b52095c](https://github.com/migrationsverket/midas/commit/cf5b52095c))
- ⚠️ **label:** remove deprecated variants ([36c893a748](https://github.com/migrationsverket/midas/commit/36c893a748))
- ⚠️ **theme:** remove deprecated tokens `borderInvalid` and `textInvalid` ([d2f1620dc4](https://github.com/migrationsverket/midas/commit/d2f1620dc4))
- ⚠️ **table:** remove deprecated prop `narrow` from table ([2b61d27b75](https://github.com/migrationsverket/midas/commit/2b61d27b75))
- ⚠️ **tabs:** remove deprecated prop `defaultSelected` ([5271e93984](https://github.com/migrationsverket/midas/commit/5271e93984))
- ⚠️ **spinner:** remove deprecated prop `dark` ([309da278c9](https://github.com/migrationsverket/midas/commit/309da278c9))
- ⚠️ **modal:** remove deprecated `ModalTrigger` and `Dialog` ([9789773886](https://github.com/migrationsverket/midas/commit/9789773886))
- ⚠️ **accordion:** remove deprecated prop `type='multiple'`, use `allowsMultipleExpanded` instead ([8c82cbd681](https://github.com/migrationsverket/midas/commit/8c82cbd681))
- ⚠️ **button:** remove small size variant from button ([06430f2df2](https://github.com/migrationsverket/midas/commit/06430f2df2))
- **skeleton:** allow for more semantically correct props ([703237ec04](https://github.com/migrationsverket/midas/commit/703237ec04))
- **button:** add back the small variant ([2112557050](https://github.com/migrationsverket/midas/commit/2112557050))
- **button:** add size property, a story and style ([946bd9aa7d](https://github.com/migrationsverket/midas/commit/946bd9aa7d))
- **search-field:** add size prop ([4dab7eea96](https://github.com/migrationsverket/midas/commit/4dab7eea96))
- **combobox:** add size prop ([e64826ab11](https://github.com/migrationsverket/midas/commit/e64826ab11))
- **date-picker:** add size prop ([c1e1a04444](https://github.com/migrationsverket/midas/commit/c1e1a04444))
- **select:** add size property ([b1519f00cd](https://github.com/migrationsverket/midas/commit/b1519f00cd))
- **date-field:** ✨ medium size ([#558](https://github.com/migrationsverket/midas/pull/558))
- **theme:** add full scale of signal-red tokens ([abdca1e267](https://github.com/migrationsverket/midas/commit/abdca1e267))

### 🩹 Fixes

- **select:** increase the margin top to give more space between tag group and select ([5514f642b0](https://github.com/migrationsverket/midas/commit/5514f642b0))
- **calendar:** add cursor: not-allowed on disabled dates ([6592b4fb15](https://github.com/migrationsverket/midas/commit/6592b4fb15))
- **accordion:** set correct height on uncontained variant ([#557](https://github.com/migrationsverket/midas/pull/557))

### 📖 Documentation changes

- **layout:** update docs on clientSideHref prop ([6f1e0807ad](https://github.com/migrationsverket/midas/commit/6f1e0807ad))
- add untracked changelog files and update tsconfig ([9527e80ac0](https://github.com/migrationsverket/midas/commit/9527e80ac0))
- **changelog:** add docusaurus style changelog and release notes ([cba214be09](https://github.com/migrationsverket/midas/commit/cba214be09))

### 🔧 Maintenance

- **deps:** bump undici in the npm_and_yarn group across 1 directory ([63e9f61a23](https://github.com/migrationsverket/midas/commit/63e9f61a23))
- **deps:** bump vite in the npm_and_yarn group across 1 directory ([193b8d80b5](https://github.com/migrationsverket/midas/commit/193b8d80b5))
- disable snapshots for duplicate states ([52197ad135](https://github.com/migrationsverket/midas/commit/52197ad135))
- use medium sized buttons ([7d55406881](https://github.com/migrationsverket/midas/commit/7d55406881))
- ⚠️ **useMessageFormatter:** remove `useMessageFormatter` since deprecation ([01d94a8d75](https://github.com/migrationsverket/midas/commit/01d94a8d75))
- **button:** fix code documentation ([28974126de](https://github.com/migrationsverket/midas/commit/28974126de))
- add npm provenance flag ([039f1daa0d](https://github.com/migrationsverket/midas/commit/039f1daa0d))
- add new eslint rules ([#545](https://github.com/migrationsverket/midas/pull/545))
- update version in eslint config ([93edc05f7c](https://github.com/migrationsverket/midas/commit/93edc05f7c))

### 🧪 Tests updated

- **button:** add await to expect tests ([6a72c8d05b](https://github.com/migrationsverket/midas/commit/6a72c8d05b))
- **button:** add a test to stories ([0348794fc7](https://github.com/migrationsverket/midas/commit/0348794fc7))
- **button:** add a test in primary story ([53f4fe042e](https://github.com/migrationsverket/midas/commit/53f4fe042e))
- **docs:** add test baseline and chromatic tests ([57d6255477](https://github.com/migrationsverket/midas/commit/57d6255477))
- **select:** fix the test ([f41535787b](https://github.com/migrationsverket/midas/commit/f41535787b))
- **select:** add test to check the size ([2c692d9ea0](https://github.com/migrationsverket/midas/commit/2c692d9ea0))

### ⚠️ Breaking Changes

- ⚠️ **tokens:** rename tokens `blue140` & `blue170` and add new tokens `blue110`, `blue120`, rename `purple140` to `purple110` ([b79d586d53](https://github.com/migrationsverket/midas/commit/b79d586d53))
- **skeleton:** variant `rectangular` is no longer available, use `rectangle` instead. Animation is now a boolean and the prop to use is `isAnimated`
- **label:** label variants are no longer available, use component `Text` instead
- **useMessageFormatter:** Adobe has deprecated this hook in favour of `useLocalizedStringFormatter`. Use that instead!
- **theme:** use `supportBorderWarning` and `textWarning` instead
- **table:** prop `narrow` is no longer available
- **tabs:** `defaultSelected` no longer works, use `defaultSelectedKey` instead
- **spinner:** prop `dark` no longer works, use `isOnColor` instead
- **modal:** `ModalTrigger` and `Dialog` no longer works, use `DialogTrigger` and `Modal` instead
- **accordion:** API now conforms to React Aria standard. Same behavior is accomplished using `allowsMultipleExpanded`
- **button:** `size='small'` no longer has any effect on button size. Allowed sizes are `'medium' | 'large'`

# 9.0.0 (2025-05-05)

### 🩹 Fixes

- **info-banner:** add correct line-height ([#540](https://github.com/migrationsverket/midas/pull/540))
- **grid:** prevent midas classnames to get overwritten ([#541](https://github.com/migrationsverket/midas/pull/541))
- **textfield:** merge textfield and input/textarea native dom props ([#499](https://github.com/migrationsverket/midas/pull/499))

### Documentation Changes

- **toast:** fix local example in storybook ([#542](https://github.com/migrationsverket/midas/pull/542))

## 8.3.0 (2025-05-03)

### 🚀 Features

- **theme:** use `--support-border-warning` instead of `--border-invalid` ([#518](https://github.com/migrationsverket/midas/pull/518))
- **textfield:** add medium size variant ([#520](https://github.com/migrationsverket/midas/pull/520))
- **layout:** change font weight for active menu item ([57e2485234](https://github.com/migrationsverket/midas/commit/57e2485234))
- **layout:** change background color for menu item ([d9ffc16bb6](https://github.com/migrationsverket/midas/commit/d9ffc16bb6))

### 🩹 Fixes

- **modal:** adjust modal header when content is scollable ([#527](https://github.com/migrationsverket/midas/pull/527))
- **combobox:** add disabled color to the icon in disabled state ([9cd5657149](https://github.com/migrationsverket/midas/commit/9cd5657149))
- **select:** add disabled styling to description ([4cabb0c8ae](https://github.com/migrationsverket/midas/commit/4cabb0c8ae))
- **select:** change invalid border from 3px to 2 px ([834f1f8fdc](https://github.com/migrationsverket/midas/commit/834f1f8fdc))
- **accordion:** add a minimal padding to allow items with margin-bottom ([e0b2d8058b](https://github.com/migrationsverket/midas/commit/e0b2d8058b))
- **accordion:** remove padding bottom for last uncontained accordionitem ([463a7fa29e](https://github.com/migrationsverket/midas/commit/463a7fa29e))
- **textfield:** remove opacity from disabled ([0332d83cb6](https://github.com/migrationsverket/midas/commit/0332d83cb6))
- **textfield:** add border bottom in disabled and change ivalid border to 2px ([2bcd1d5beb](https://github.com/migrationsverket/midas/commit/2bcd1d5beb))

### Documentation Changes

- improvements to preview 💅 🔍 ✨ ([#530](https://github.com/migrationsverket/midas/pull/530))

## 8.2.0 (2025-05-01)

### 🚀 Features

- **theme:** add --icon-tertiary, new color for --icon-secondary ([f0ef381472](https://github.com/migrationsverket/midas/commit/f0ef381472))
- **label:** deprecate prop variant and add new css class ([42e33be662](https://github.com/migrationsverket/midas/commit/42e33be662))
- **tooltip:** allow locale agnostic tooltip placement ([#492](https://github.com/migrationsverket/midas/pull/492))

### 🩹 Fixes

- **accordion:** remove disabled styling if component has disabled children ([1c704b714d](https://github.com/migrationsverket/midas/commit/1c704b714d))
- **checkbox:** set correct line-height and adjust high contrast visibility ([6ca7ea9ba9](https://github.com/migrationsverket/midas/commit/6ca7ea9ba9))

### Documentation Changes

- **propstable:** add support for enums in table ([#511](https://github.com/migrationsverket/midas/pull/511))
- **modal:** change arg types in storybook ([f9588f170b](https://github.com/migrationsverket/midas/commit/f9588f170b))

## 8.1.0 (2025-05-02)

### 🚀 Features

- **accordion:** accordion status ✅ / 🚨 ([#485](https://github.com/migrationsverket/midas/pull/485))

### 🩹 Fixes

- **theme:** add dark mode focus ([#483](https://github.com/migrationsverket/midas/pull/483))
- **modal:** make text in modal selectable ([#490](https://github.com/migrationsverket/midas/pull/490))
- **accordion:** rename invalid token ([e4b13c928](https://github.com/migrationsverket/midas/commit/e4b13c928))
- **select:** remove explicit size for indeterminate symbol ([5f805c134](https://github.com/migrationsverket/midas/commit/5f805c134))
- **select:** change checkbox size to prevent disappearing border ([3ab520633](https://github.com/migrationsverket/midas/commit/3ab520633))

# 8.0.0 (2025-05-01)

### 🚀 Features

- **spinner:** change prop `dark` to `isOnColor` ([#443](https://github.com/migrationsverket/midas/pull/443))
- ✨ add errorPosition to form fields ([#416](https://github.com/migrationsverket/midas/pull/416))
- **layout:** new navbar component and external variant of layout ([ad54f5955](https://github.com/migrationsverket/midas/commit/ad54f5955))
- ✨💄 add semantic z-index tokens ([#401](https://github.com/migrationsverket/midas/pull/401))

### 🩹 Fixes

- **calendar:** add high contrast styling for selected date ([a5af1cafe](https://github.com/migrationsverket/midas/commit/a5af1cafe))
- **calendar:** sync calendars ([3e7b4fb06](https://github.com/migrationsverket/midas/commit/3e7b4fb06))
- **calendar:** add border for high contrast mode ([7ed989df8](https://github.com/migrationsverket/midas/commit/7ed989df8))
- **radio:** add support for horizontal orientation ([e5c9ad3eb](https://github.com/migrationsverket/midas/commit/e5c9ad3eb))
- **link:** remove active styling in disabled state ([71c1e1400](https://github.com/migrationsverket/midas/commit/71c1e1400))
- **heading:** set correct styles for heading and affected components ([#394](https://github.com/migrationsverket/midas/pull/394))
- **accordion:** fix responsive content hiding when changing screen size ([#446](https://github.com/migrationsverket/midas/pull/446))
- **button:** add cursor styling for disabled state ([1ab3f6c55](https://github.com/migrationsverket/midas/commit/1ab3f6c55))
- **date-picker:** add missing disabled styles ([492a1b789](https://github.com/migrationsverket/midas/commit/492a1b789))
- **combobox:** fix background color to input ([6ec2c1d3e](https://github.com/migrationsverket/midas/commit/6ec2c1d3e))
- **theme:** replace invalid text and border colors in dark mode ([a6259f46c](https://github.com/migrationsverket/midas/commit/a6259f46c))

### Documentation Changes

- **calendar:** update docs ([#469](https://github.com/migrationsverket/midas/pull/469))
- **link-button:** remove live-code from docs ([#451](https://github.com/migrationsverket/midas/pull/451))
- **heading:** expose ElementType ([79b85f4e4](https://github.com/migrationsverket/midas/commit/79b85f4e4))
- **tabs:** remove generic in prop interface ([d8bcf2b92](https://github.com/migrationsverket/midas/commit/d8bcf2b92))
- **tabs:** remove live code and update documentation ([c4b2c2e47](https://github.com/migrationsverket/midas/commit/c4b2c2e47))
- **tooltip:** update tooltip documentation 🔧 ([#439](https://github.com/migrationsverket/midas/pull/439))
- **label:** remove live code and update documentation ([1803a3ee1](https://github.com/migrationsverket/midas/commit/1803a3ee1))
- **table:** add prop comment ([6089593a4](https://github.com/migrationsverket/midas/commit/6089593a4))
- new page explaining tokens and use of color + removed and updated tokens ([c970f0eb5](https://github.com/migrationsverket/midas/commit/c970f0eb5))
- **text:** remove union type for documentation visibility ([675b94795](https://github.com/migrationsverket/midas/commit/675b94795))
- define error types at component level ([14dc2b8da](https://github.com/migrationsverket/midas/commit/14dc2b8da))
- update link docs with new code and examples ([a25a2def3](https://github.com/migrationsverket/midas/commit/a25a2def3))
- use markdown links ([f1fb5714b](https://github.com/migrationsverket/midas/commit/f1fb5714b))

## 7.1.0 (2025-05-01)

### 🚀 Features

- ✨💄 add semantic z-index tokens ([#401](https://github.com/migrationsverket/midas/pull/401))

### 🩹 Fixes

- **date-picker:** add missing disabled styles ([10b394897](https://github.com/migrationsverket/midas/commit/10b394897))
- **combobox:** fix background color to input ([997eac80b](https://github.com/migrationsverket/midas/commit/997eac80b))
- **theme:** replace invalid text and border colors in dark mode ([3291a9cbd](https://github.com/migrationsverket/midas/commit/3291a9cbd))

# 7.0.0 (2025-05-01)

This was a version bump only for components to align it with other projects, there were no code changes.

## 6.2.0 (2025-05-01)

### 🚀 Features

- **badge:** 🆕 new component - badge to indicate user of unread items

### 🩹 Fixes

- **theme:** update icon-secondary with new value for dark mode
- **date-picker:** add disabled style to divider
- **theme:** update more tokens in tokens.ts
- **theme:** update some tokens to new naming convention
- **tabs:** fix dark mode on tabs and example on docweb
- **theme:** change the token value to icon secondary
- **link-button:** fix secondary border and icon color in dark mode

## 6.1.0 (2025-05-01)

### 🚀 Features

- **text:** add description slot ([73d308a13](https://github.com/migrationsverket/midas/commit/73d308a13))

### 🩹 Fixes

- **textfield:** fix token on input value ([e79f935e3](https://github.com/migrationsverket/midas/commit/e79f935e3))
- **link-button:** add pseudo-classes in CSS link-button ([#385](https://github.com/migrationsverket/midas/pull/385))

## 6.0.1 (2025-05-01)

### 🩹 Fixes

- **select:** 🐛 Selected values doesn't match selected IDs

# 6.0.0 (2025-05-01)

### 🚀 Features

- **modal:** replace h2 with heading component
- ⚠️ **modal:** deprecate `ModalTrigger` and `Dialog`
- **modal:** fix overlay position to avoid moving the modal when y-overflow
- **modal:** increase z-index on overlay
- **modal:** add focustrap to modal
- **modal:** add styles and clean up types
- **modal:** add boilerplate code for new modal implementation
- use `cursor: not-allowed` for disabled elements

### 🩹 Fixes

- **layout:** change minimize menu button to icon variant
- **button:** change iconbtn color token
- **button:** tokenize icon button for better dark mode support
- **button:** clarify use of labels on button groups
- **button:** clarify use of labels on button groups
- add react types to dependencies
- remove test setup from build

### ⚠️ Breaking Changes

- **modal:** Use the new DialogTrigger and Modal instead of ModalTrigger and Dialog. New API will apply.

## 5.0.1 (2025-03-25)

### 🩹 Fixes

- **checkbox:** swap old focus token
- **checkbox:** swap old tokens
- **radio:** remove old tokens
- **link-button:** fix colors on hover state
- **toast:** re-organize animations and breakpoints
- **toast:** remove explicit dep
- **toast:** update react-aria deps
- **toast:** add temporary implementation of useToastState

### Documentation Changes

- display project changelog on docweb

# 5.0.0 (2025-03-17)

### 🚀 Features

- ⚠️ support for dark mode across all components

### 🩹 Fixes

- **button:** deprecate small version
- **card:** deprecate card background
- **date-picker:** change selected date color to blue150
- **date-picker:** resize button in invalid state, fixes #312
- **date-picker:** change cursor to pointer
- **layout:** design adjustments
- **search-field:** use aria-label instead of hidden label
- **select:** remove unsupported attribute
- **select:** change direct element selector
- **table:** deprecate narrow version

### Documentation Changes

- dark mode support for storybook and docusaurus
- add instructions for bug reporting
- dark mode page on docweb
- add security disclaimers
- update select docs
- fix new tokens
- fix local dark mode on portals in SB
- updated docs with tokens
- dark mode header image
- **docs:** add new UIkit
- **localization:** add dev instructions for localization

### ⚠️ Breaking Changes

- dark mode :city_sunrise:

# 4.0.0 (2025-03-10)

### 🚀 Features

- ⚠️ updated select, multi-select and modal components

### 🩹 Fixes

- **layout:** design adjustments
- **radio:** change cursor to pointer

### Documentation Changes

- **date-picker:** add style unavailable and code example for Unavailable Date in docs
- **docs:** add new UIkit

### ⚠️ Breaking Changes

- `Select`, `MultiSelect` and `Modal` now have updated API:s, expect things not to work as before. Make sure to check the API:s before upgrading.

## 3.1.0 (2025-03-06)

### 🚀 Features

- **button:** set primary border to 2px when in high-contrast mode ([fdcf32e1d](https://github.com/migrationsverket/midas/commit/fdcf32e1d))

### 🩹 Fixes

- **calendar** set default weekday style to `short` ([#303](https://github.com/migrationsverket/midas/pull/303))
- **checkbox:** change cursor to pointer ([d5ce18403](https://github.com/migrationsverket/midas/commit/d5ce18403))
- **date-picker:** change selected date color to blue150 ([6a7e856a9](https://github.com/migrationsverket/midas/commit/6a7e856a9))
- **date-picker:** resize button in invalid state, fixes #312 ([#312](https://github.com/migrationsverket/midas/issues/312))
- **datepicker:** change cursor to pointer ([5425f7282](https://github.com/migrationsverket/midas/commit/5425f7282))
- **radio:** change cursor to pointer ([c18ec8f4e](https://github.com/migrationsverket/midas/commit/c18ec8f4e))

### Documentation Changes

- add new UIkit ([a47947b63](https://github.com/migrationsverket/midas/commit/a47947b63))
- add instructions for bug reporting ([93205ee30](https://github.com/migrationsverket/midas/commit/93205ee30))
- **date-picker:** add style unavailable and code example for Unavailable Date in docs ([469da9424](https://github.com/migrationsverket/midas/commit/469da9424))

# 3.0.0 (2025-02-28)

### 🚀 Features

- ⚠️ **search-field:** remove broken property ([1c04349ce](https://github.com/migrationsverket/midas/commit/1c04349ce))

### 🩹 Fixes

- **card:** append props.className ([#295](https://github.com/migrationsverket/midas/pull/295))
- **search-field:** move validation error message ([85c1b7990](https://github.com/migrationsverket/midas/commit/85c1b7990))
- **search-field:** useSearchField to validate input and use internal key events ([fbe8cf54a](https://github.com/migrationsverket/midas/commit/fbe8cf54a))
- **search-field:** handle custom error messages ([99649c163](https://github.com/migrationsverket/midas/commit/99649c163))
- **search-field:** add disabled styling ([f508f2f6d](https://github.com/migrationsverket/midas/commit/f508f2f6d))
- **search-field:** add validation error utility function ([1f4758e41](https://github.com/migrationsverket/midas/commit/1f4758e41))
- **search-field:** add border bottom and pixel push some paddings ([e53d56bb7](https://github.com/migrationsverket/midas/commit/e53d56bb7))
- **search-field:** validation text ([#290](https://github.com/migrationsverket/midas/pull/290))

### Documentation Changes

- **search-field:** add stories ([8766d4d8e](https://github.com/migrationsverket/midas/commit/8766d4d8e))

### ⚠️ Breaking Changes

- **search-field:** `isRequired` property of `SearchField` is no longer supported

## 2.0.1 (2025-02-27)

### 🩹 Fixes

- **radio:** fix hover on mobile, remove 100% height on RadioGroup ([#286](https://github.com/migrationsverket/midas/pull/286))
- **text-field:** update dossnr regex to support new delimiter ([c5e1b4428](https://github.com/migrationsverket/midas/commit/c5e1b4428))
- **text-field:** add rule for matching delimiters for doss nr ([026073775](https://github.com/migrationsverket/midas/commit/026073775))
- **text-field:** cover more cases on dossnr ([0f27d8b33](https://github.com/migrationsverket/midas/commit/0f27d8b33))

### Documentation Changes

- update get started with node 22 ([098e4e1e0](https://github.com/migrationsverket/midas/commit/098e4e1e0))

# 2.0.0 (2025-02-25)

### 🚀 Features

- **layout:** design improvements + tooltip ([#231](https://github.com/migrationsverket/midas/pull/231))
- ⚠️ **textarea:** rename maxCharacters property ([06116cee9](https://github.com/migrationsverket/midas/commit/06116cee9))
- ⚠️ **text-field:** rename maxCharacters property ([44eec760e](https://github.com/migrationsverket/midas/commit/44eec760e))
- **tooltip:** new component tooltip ([3bc3fcd4f](https://github.com/migrationsverket/midas/commit/3bc3fcd4f))

### 🩹 Fixes

- **accessibility:** fix focus for high contrast mode ([#267](https://github.com/migrationsverket/midas/pull/267))
- **accordion:** append classname ([aaaa0ddb1](https://github.com/migrationsverket/midas/commit/aaaa0ddb1))
- **accordion:** remove dependency array from useLayoutEffect - fix render of dynamic content in AccordionItem ([db4c920ee](https://github.com/migrationsverket/midas/commit/db4c920ee))
- **accordion:** fix render of dynamic content in AccordionItem ([#283](https://github.com/migrationsverket/midas/pull/283))
- **combobox:** append classname ([570a1998e](https://github.com/migrationsverket/midas/commit/570a1998e))
- **components:** append prop.className ([#279](https://github.com/migrationsverket/midas/pull/279))
- **file-upload:** pass unhandled props ([fc90980d9](https://github.com/migrationsverket/midas/commit/fc90980d9))
- **file-upload:** add autdocs config ([809f0b894](https://github.com/migrationsverket/midas/commit/809f0b894))
- **file-upload:** import react to get autodocs props ([e6467ca66](https://github.com/migrationsverket/midas/commit/e6467ca66))
- **file-upload:** pass unhandled props to the FileTrigger component ([#277](https://github.com/migrationsverket/midas/pull/277))
- **layout:** design adjustments ([f086ad5fe](https://github.com/migrationsverket/midas/commit/f086ad5fe))
- **layout:** fix bug where mobile menu wouldn't open ([c61923662](https://github.com/migrationsverket/midas/commit/c61923662))
- **logo:** append classname ([66a189a6c](https://github.com/migrationsverket/midas/commit/66a189a6c))
- **radio:** append classname ([796173ba2](https://github.com/migrationsverket/midas/commit/796173ba2))
- **tag:** append classname ([df88ec9fb](https://github.com/migrationsverket/midas/commit/df88ec9fb))
- **textarea:** add validation for minLength property ([8df1f931a](https://github.com/migrationsverket/midas/commit/8df1f931a))
- **textarea:** append classname ([cdd9f3e5c](https://github.com/migrationsverket/midas/commit/cdd9f3e5c))
- **textarea:** set initial counter value on render ([924f5abda](https://github.com/migrationsverket/midas/commit/924f5abda))
- **text-field:** append classname ([53f5b603c](https://github.com/migrationsverket/midas/commit/53f5b603c))
- **text-field:** set initial counter value on render ([0e9e4a44d](https://github.com/migrationsverket/midas/commit/0e9e4a44d))
- **text-field:** set the initial value for useState ([#280](https://github.com/migrationsverket/midas/pull/280))
- **theme:** add global css export ([#282](https://github.com/migrationsverket/midas/pull/282))
- **tooltip:** append classname ([0e6e6e483](https://github.com/migrationsverket/midas/commit/0e6e6e483))

### Documentation Changes

- dropdown + layout + tooltip ([28d3bc661](https://github.com/migrationsverket/midas/commit/28d3bc661))
- **components:** sync docusaurus and storybook autodocs config ([4e061ad4d](https://github.com/migrationsverket/midas/commit/4e061ad4d))
- **docs:** add documentation about skeleton component ([460bf602c](https://github.com/migrationsverket/midas/commit/460bf602c))
- **docs:** add design pattern about loaders ([702136a89](https://github.com/migrationsverket/midas/commit/702136a89))
- **docs:** add link to design pattern ([38db9d2de](https://github.com/migrationsverket/midas/commit/38db9d2de))
- **file-upload:** manually extend react aria props for autodocs ([07ecde229](https://github.com/migrationsverket/midas/commit/07ecde229))

### ⚠️ Breaking Changes

- **textarea:** TextArea propert maxCharacters is renamed to maxLength

## 1.3.0 (2025-02-19)

### 🚀 Features

- **accordion:** support react nodes in title ([#259](https://github.com/migrationsverket/midas/pull/259))
- **text-field:** add dossier number validation ([#261](https://github.com/migrationsverket/midas/pull/261))

### 🩹 Fixes

- **accordion:** support any elements in title ([1129fd742](https://github.com/migrationsverket/midas/commit/1129fd742))
- **card:** add React.useId to generate unique id ([160319d03](https://github.com/migrationsverket/midas/commit/160319d03))
- **card:** fix to read title and content ([dd8d07c72](https://github.com/migrationsverket/midas/commit/dd8d07c72))
- **card:** remove the id content from p tag ([54e4fe9cd](https://github.com/migrationsverket/midas/commit/54e4fe9cd))
- **docs:** update theme imports ([5cbd797f4](https://github.com/migrationsverket/midas/commit/5cbd797f4))
- **table:** show hover background color for striped table ([a6b4f35d5](https://github.com/migrationsverket/midas/commit/a6b4f35d5))
- **table:** striped table hover effect and unused props ([#250](https://github.com/migrationsverket/midas/pull/250))
- **table:** add pointer if row has a link ([#262](https://github.com/migrationsverket/midas/pull/262))
- **table:** preserve classNames when using props.className ([d7a9142cd](https://github.com/migrationsverket/midas/commit/d7a9142cd))
- **text-field:** add dossier number validation ([b3027b5b9](https://github.com/migrationsverket/midas/commit/b3027b5b9))
- **text-field:** +/- divider should be optional ([b1393263a](https://github.com/migrationsverket/midas/commit/b1393263a))
- **theme:** point to theme types ([#248](https://github.com/migrationsverket/midas/pull/248))
- **theme:** reorder theme export ([#265](https://github.com/migrationsverket/midas/pull/265))

## 1.2.0 (2025-02-11)

### 🚀 Features

- **components:** new api and style for accordion ([efab0a198](https://github.com/migrationsverket/midas/commit/efab0a198))
- **components:** add nvm config ([7cbbce66e](https://github.com/migrationsverket/midas/commit/7cbbce66e))

### 🩹 Fixes

- import/export text-field css directly from css module ([#212](https://github.com/migrationsverket/midas/pull/212))
- **components:** fix text when titles are longer than one row ([28b06cd31](https://github.com/migrationsverket/midas/commit/28b06cd31))
- **info-banner:** fix icon to be in same line with text in docs and story ([f37b798c3](https://github.com/migrationsverket/midas/commit/f37b798c3))
- **theme:** create separate theme export ([a6c95a23c](https://github.com/migrationsverket/midas/commit/a6c95a23c))

## 1.1.0 (2025-01-31)

### 🚀 Features

- **components:** new api and style for accordion

## 1.0.2 (2025-01-27)

### 🚀 Features

- **modal:** create a new component
- **button:** add react aria button component
- **button:** added tertiary and danger themes
- **button:** remove underline from tertiary button
- **button:** add icon and iconSize prop and logic to make icon smaller when size=small
- **button:** update button stories
- **button:** remove unused icon
- **button:** add property to change button's icon direction
- **button:** change inline style to class style
- **button:** add buttongroup component, move mobile rules
- ⚠️ **card:** new api, replace button with stretched link
- **card:** support custom link component
- **checkbox:** select all checkbox
- **checkbox:** new wrapper
- **combobox:** create a combobox component with styling
- **date-picker:** new wrapper
- **date-picker:** new datepicker
- **date-picker:** datepicker renamed daterangepicker in favor of datepicker
- **docs:** add docusaurus boilerplate
- **dropdown:** new component
- **file-upload:** new wrapper
- **flex:** add fluid variant
- **flex:** can now take all props of usual div
- **info-banner:** add support for ReactNodes in message
- **info-banner:** dismissable banner
- **link:** add standalone link variant
- **link:** ability to stretch link in parent
- **link:** add icon in prop, add disabled, and add states in css
- **link-button:** inherits api from button
- **link-button:** add full width
- **link-button:** add icon
- **logo:** new variants and refactor
- ⚠️ **modal:** new API
- **multi-select:** new component
- **radio:** new wrapper
- **search-field:** props rewrite
- **select:** new wrapper
- **sidebar:** new component
- **storybook:** add boilerplate storybook instance
- **table:** new component!
- **table:** add docs + striped option
- **tag:** new component
- **tertiary button:** change padding
- **text-area:** creat textArea component
- **text-field:** add ssn validation
- **text-field:** support counter and maxCharacters
- **ui:** export new components
-

### 🩹 Fixes

- **accordion:** hover on trigger
- **accordion:** update icon size
- **accordion:** color on iOS
- **button:** add large option to size in storybook and fix styling to tertiary
- **button:** change name large to null in the size option in storybook
- **button:** add icon variant
- **button:** share api with link-button
- **button:** change property name to iconPlacement
- **button:** adjust spacing
- **button:** update icon size
- **button:** fix styling to focus-visible state
- **button:** delete the third box-shadow and fix style to all
- **button:** add variable focus in tokens.css and fix the style with variable
- **button:** add press style on icon btn
- **button:** change the styling in focus visible to a variable
- **button:** correct spacing on icon button
- **button:** remove pixel and rem mixing
- **card:** accessibility fix on icon
- **card:** only animate out arrow
- **card:** correct border-color
- **card:** better column stretching
- **card:** support custom link
- **checkbox:** change styling of description
- **checkbox:** fix gap between label and description
- **checkbox:** change to lucide icon and fix css
- **checkbox:** fix checkbox size and disabled state css
- **checkbox:** change back to polyline for checkmark
- **checkbox:** add the animation back again
- **checkbox:** select all can be indeterminate
- **checkbox:** change the styling in focus visible to a variable
- **checkbox:** fix state could be null
- **combobox:** fix disabled state style and fix combobox test
- **combobox:** rewrite to new wrapper
- **combobox:** fix props
- **combobox:** button alignment
- **combobox:** focus style fix
- **combobox:** chevron icon will be upp when select is opened
- **combobox:** add aria-expanded to css to rotate chevron icon
- **combobox:** update icon size
- **combobox:** new focus style
- **combobox:** support modals
- **combobox:** color on iOS
- **date-picker:** correct colors
- **date-picker:** update icon size
- **date-picker:** change the styling in focus visible to a variable
- **date-picker:** new focus state
- **date-picker:** dependency update
- **date-picker:** spacing on timefields
- **date-picker:** support modals
- **date-picker:** color on iOS
- **docs:** change doc structure
- **docs:** accessibility is back
- **docs:** mend broken pages
- **docs:** fix top banner
- **docs:** test commit on GitHub
- **docs:** updates to accomodate storybook
- **docs:** remove "build with"
- **docs:** fix storybook link
- **docs:** new frontpage
- **docs:** update url
- **file-upload:** update icon size
- **file-upload:** fix text overflow mobile
- **flex:** better column stretching
- **flex:** fix column wrapping
- **grid:** better column stretching
- **info-banner:** fix dismissable button
- **info-banner:** add div props to info-banner
- **info-banner:** fix classname info clsx
- **info-banner:** update icon size
- **link:** icon stays in size
- **link:** ignore icon prop if link is standalone
- **link:** fix style to center the icon with text
- **link:** fix the wrong style
- **link:** add style underline to hover and active state
- **link:** add visited state to css
- **link:** add url address which leads to link component in docsweb
- **link:** commit
- **link:** support custom link component
- **link-button:** fix styling justify-content
- **link-button:** fix padding
- **link-button:** adjust styles + add focus styles
- **link-button:** add variants
- **link-button:** change gap to 0.5rem
- **link-button:** remove the duplicated code
- **link-button:** change justify-content to center to make fullwidth look better
- **link-button:** custom link component
- **link-button:** external link icon on target \_blank
- **linkButton:** use button style and fix the story for icon
- **logo:** add support for all `<div>` props, like className
- **logo:** html tag name fix
- **modal:** delete trigger button and fix styling
- **modal:** fix styling in css file
- **modal:** delete icon backgrund-color in css file
- **modal:** update modal docs
- **modal:** fix bug of unopenable modal + new docs
- **modal:** fix spacing
- **modal:** adjust max height and overflow
- **multi-select:** style adjustments
- **multi-select:** support for all default key
- **multi-select:** validation
- **multi-select:** change remove to update list
- **multi-select:** support modals
- **multi-select:** null on item fix
- **multi-select:** fix intermittent errors in tag removal
- **radio:** remove padding
- **radio:** change padding on label and helper text
- **radio:** remove invalid line and fix css
- **radio:** change gap between elements to 0.5rem
- **radio:** change the styling in focus visible to a variable
- **radio:** move radioGroup storybook to radio storybook, and fix tsconfig
- **search-field:** update icon size
- **search-field:** inherit focus from text-field
- **search-field:** fix padding to remove style error between button and input
- **select:** remove padding and add variables
- **select:** fix list spacing
- **select:** change to lucide icon
- **select:** fix icon alignment
- **select:** remove hard value
- **select:** add aria-expanded to css to rotate chevron icon
- **select:** change to border
- **select:** update icon size
- **select:** change box-shadow to border
- **select:** change the styling in focus visible to a variable
- **select:** support modals
- **table:** use client
- **table:** update icon size
- **tabs:** new focus state
- **tabs:** fix styles
- **tabs:** responsive
- **tag:** fix stories and css and delete unuse codes
- **tag:** styling + dismissable
- **textarea:** fix handleChange run when element focus
- **textarea:** remove focus animation
- **textarea:** fix focus
- **textarea:** change color
- **text-field:** fix text color in invald error to red color
- **text-field:** fix text color in invald error to red color
- **text-field:** update icon size
- **text-field:** remove focus animation
- **text-field:** fix focus
- **text-field:** update error message docs + support
- **text-field:** change error message when > maxCharacter
- **text-field, textarea:** fix spacing
- **theme:** include tokens again
- **toast:** larger icon
- **toast:** fix button size
- **toast:** update icon size
- **toast:** new focus state
- **ui:** add modal
- **ui:** update theme version

### ⚠️ Breaking Changes

- **modal:** new API
- **card:** new card api

## 1.0.1 (2025-01-27)

### 🚀 Features

- **tag:** create a new component
- **modal:** create a new component
- **modal:** fix styling, delete not used codes and add button component
- **button:** added tertiary and danger themes
- **button:** remove underline from tertiary button
- **button:** add icon and iconSize prop and logic to make icon smaller when size=small
- **button:** add property to change button's icon direction
- **button:** change inline style to class style
- **button:** add buttongroup component, move mobile rules
- ⚠️ **card:** new api, replace button with stretched link
- **card:** support custom link component
- **checkbox:** select all checkbox
- **checkbox:** new wrapper
- **combobox:** create a combobox component with styling
- **date-picker:** new wrapper
- **date-picker:** datepicker renamed daterangepicker in favor of datepicker
- **dropdown:** new component
- **fileupload:** new wrapper
- **flex:** add fluid variant
- **flex:** can now take all props of usual div
- **grid:** add fluid variant
- **grid:** can now take all props of usual div
- **info-banner:** add support for ReactNodes in message
- **info-banner:** dismissable banner
- **link:** add standalone link variant
- **link:** ability to stretch link in parent
- **link:** add icon in prop, add disabeld, and add states in css
- **link-button:** inherits api from button
- **link-button:** add own style, delete unuse codes, and fix the stories
- **link-button:** add full width
- **linkButton:** add icon
- **logo:** new variants and refactor
- **multi-select:** new component
- **radio:** new wrapper
- **searchfield:** props rewrite
- **select:** new wrapper
- **sidebar:** new component
- **table:** new component!
- **table:** add docs + striped option
- **tag:** new component
- **tertiary button:** change padding
- **textArea:** creat textArea component
- **textarea:** new component
- **textarea:** new wrapper
- **text-field:** add ssn validation
- **text-field:** support counter and maxCharacters
- **ui:** export new components

### 🩹 Fixes

- **accordion:** hover on trigger
- **accordion:** update icon size
- **accordion:** color on iOS
- **breadcrumbs:** fix styles + new build
- **button:** add large option to size in storybook and fix styling to tertiary
- **button:** change name large to null in the size option in storybook
- **button:** add icon variant
- **button:** share api with link-button
- **button:** change property name to iconPlacement
- **button:** delete unused inline style and fix merge
- **button:** adjust spacing
- **button:** update icon size
- **button:** fix styling to focus-visible state
- **button:** delete the third box-shadow and fix style to all
- **button:** remove the duplicated code
- **button:** move the styling from global to under button class
- **button:** add variable focus in tokens.css and fix the style with variable
- **button:** add press style on icon btn
- **button:** change the styling in focus visible to a variable
- **button:** correct spacing on icon button
- **button:** remove pixel and rem mixing
- **card:** accessibility fix on icon
- **card:** only animate out arrow
- **card:** correct border-color
- **card:** better column stretching
- **card:** support custom link
- **checkbox:** change styling of description
- **checkbox:** change to luide icon and fix css
- **checkbox:** change back to polyline for checkmark
- **checkbox:** add the animation back again
- **checkbox:** remove unused icons
- **checkbox:** change gap to 0.5rem
- **checkbox:** remove left line when invalid
- **checkbox:** adjust styling
- **checkbox:** select all can be indeterminate
- **checkbox:** change the styling in focus visible to a variable
- **checkbox:** fix state could be null
- **combobox:** add a story autocomplete,fix storybook name,the tag to ComboBox,and style focus state
- **combobox:** fix disabled state style and fix combobox test
- **combobox:** rewrite to new wrapper
- **combobox:** fix props
- **combobox:** button alignment
- **combobox:** focus style fix
- **combobox:** chevron icon will be upp when select is opened
- **combobox:** add aria-expanded to css to rotate chevron icon
- **combobox:** update icon size
- **combobox:** fix style
- **combobox:** support modals
- **combobox:** color on iOS
- **date-picker:** correct colors
- **date-picker:** update icon size
- **date-picker:** change the styling in focus visible to a variable
- **date-picker:** add variable
- **date-picker:** new focus state
- **date-picker:** spacing on timefields
- **date-picker:** support modals
- **date-picker:** color on iOS
- **docs:** change doc structure
- **docs:** accessibility is back
- **docs:** mend broken pages
- **docs:** fix top banner
- **docs:** updates to accommodate storybook
- **docs:** remove "build with"
- **docs:** fix storybook link
- **docs:** new frontpage
- **file-upload:** fix text overflow mobile
- **flex:** better column stretching
- **flex:** fix column wrapping
- **grid:** better column stretching
- **info-banner:** fix dismissable button
- **info-banner:** add div props to info-banner
- **info-banner:** fix classname info clsx
- **info-banner:** update icon size
- **link:** icon stays in size
- **link:** ignore icon prop if link is standalone
- **link:** fix style to center the icon with text
- **link:** fix the wrong style
- **link:** add style underline to hover and active state
- **link:** add visited state to css
- **link:** add url address which leads to link component in docs
- **link:** support custom link component
- **link-button:** fix styling justify-content
- **link-button:** fix padding
- **link-button:** adjust styles + add focus styles
- **link-button:** add variants
- **link-button:** change gap to 0.5rem
- **link-button:** change justify-content to center to make fullwidth look better
- **link-button:** custom link component
- **link-button:** external link icon on target \_blank
- **linkButton:** use button style and fix the story for icon
- **logo:** add support for all `<div>` props, like className
- **logo:** html tag name fix
- **modal:** delete trigger button and fix styling
- **modal:** delete unused styling, and move styling for storybook to storybook
- **modal:** fix styling in css file
- **modal:** delete icon background-color in css file
- **modal:** update modal docs
- **modal:** fix bug of unopenable modal + new docs
- **modal:** fix spacing
- **modal:** adjust max height and overflow
- **multi-select:** style adjustments
- **multi-select:** support for all default key
- **multi-select:** validation
- **multi-select:** support modals
- **multi-select:** null on item fix
- **multi-select:** fix intermittent errors in tag removal
- **radio:** remove padding
- **radio:** change padding on label and helper text
- **radio:** remove invalid line and fix css
- **radio:** change gap between elements to 0.5rem
- **radio:** change the styling in focus visible to a variable
- **search-field:** update icon size
- **search-field:** inherit focus from text-field
- **search-field:** fix padding to remove style error between button and input
- **select:** remove padding and add variables
- **select:** fix list spacing
- **select:** use client
- **select:** change to lucide icon
- **select:** fix icon alignment
- **select:** remove hard value
- **select:** add aria-expanded to css to rotate chevron icon
- **select:** change to border
- **select:** update icon size
- **select:** change box-shadow to border
- **select:** change the styling in focus visible to a variable
- **select:** support modals
- **table:** update icon size
- **tabs:** new focus state
- **tabs:** fix styles
- **tabs:** responsive
- **tag:** styling + dismissable
- **text-field:** fix text color in invald error to red color
- **textarea:** fix handleChange run when element focus
- **textarea:** remove focus animation
- **textarea:** fix focus
- **textarea:** fix to show the error when the characters be more from max
- **textarea:** change color
- **textarea:** change error message at maxCharacters
- **text-field:** remove padding
- **text-field:** fix alignment
- **text-field:** fix error message alignment
- **text-field:** fix text color in invald error to red color
- **text-field:** update icon size
- **text-field:** remove focus animation
- **text-field:** fix focus
- **text-field:** change error message when > maxCharacter
- **text-field, textarea:** fix spacing
- **toast:** larger icon
- **toast:** fix button size + new build
- **toast:** update icon size
- **toast:** new focus state
- **ui:** add modal

### ⚠️ Breaking Changes

- **modal:** new API
- **card:** new card api
- ⚠️ **toast:** new build
- ⚠️ **text-field:** new build
- ⚠️ **textarea:** new build
- ⚠️ **tabs:** new build
- ⚠️ **table:** new build
- ⚠️ **spinner:** new build
- ⚠️ **select:** new build
- ⚠️ **search-field:** new build
- ⚠️ **radio:** new build + replace vite test
- ⚠️ **logo:** new build
- ⚠️ **link-button:** new build
- ⚠️ **link:** new build
- ⚠️ **info-banner:** new build
- ⚠️ **grid:** new build
- ⚠️ **flex:** new build
- ⚠️ **file-upload:** new build
- ⚠️ **date-picker:** new build
- ⚠️ **combobox:** new build
- ⚠️ **checkbox:** new build
- ⚠️ **card:** new build
- ⚠️ **button:** new build
- ⚠️ **breadcrumbs:** new build
- ⚠️ **accordion:** new build

# Changelog

All notable changes to this project will be documented in this file. See [conventional commits](https://www.conventionalcommits.org/) for commit guidelines.

---
