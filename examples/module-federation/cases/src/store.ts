// The cases micro frontend's Redux store. A module-level singleton: the
// remote has one instance of this module per page, so the exposed ./App and
// ./menu both get this same store.
import {
  configureStore,
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit'

export type CaseStatus = 'open' | 'closed'

export interface Case {
  id: string
  applicant: string
  type: string
  received: string
  status: CaseStatus
}

export const caseTypes = [
  'Arbetstillstånd',
  'Uppehållstillstånd',
  'Medborgarskap',
]

// Stands in for an API call
const fetchCases = () =>
  new Promise<Case[]>(resolve =>
    setTimeout(
      () =>
        resolve([
          {
            id: 'A-1001',
            applicant: 'Ada Lind',
            type: 'Arbetstillstånd',
            received: '2026-10-02',
            status: 'open',
          },
          {
            id: 'A-1002',
            applicant: 'Omar Nilsson',
            type: 'Uppehållstillstånd',
            received: '2026-10-14',
            status: 'open',
          },
          {
            id: 'A-1003',
            applicant: 'Mei Berg',
            type: 'Medborgarskap',
            received: '2026-11-03',
            status: 'closed',
          },
        ]),
      500,
    ),
  )

let nextId = 1004

interface CasesState {
  items: Case[]
  status: 'idle' | 'loading' | 'loaded'
}

export const loadCases = createAsyncThunk('cases/load', fetchCases, {
  // Both the menu and the case list ask for the cases; only load them once
  condition: (_, { getState }) =>
    (getState() as RootState).cases.status === 'idle',
})

const casesSlice = createSlice({
  name: 'cases',
  initialState: { items: [], status: 'idle' } as CasesState,
  reducers: {
    addCase: {
      reducer: (state, action: PayloadAction<Case>) => {
        state.items.push(action.payload)
      },
      prepare: (item: Omit<Case, 'id' | 'status'>) => ({
        payload: {
          ...item,
          id: `A-${nextId++}`,
          status: 'open' as const,
        },
      }),
    },
    closeCase: (state, action: PayloadAction<string>) => {
      const item = state.items.find(c => c.id === action.payload)
      if (item) item.status = 'closed'
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadCases.pending, state => {
        state.status = 'loading'
      })
      .addCase(loadCases.fulfilled, (state, action) => {
        // Keep cases added while the list was loading
        state.items = [...action.payload, ...state.items]
        state.status = 'loaded'
      })
  },
})

export const { addCase, closeCase } = casesSlice.actions

export const store = configureStore({
  reducer: { cases: casesSlice.reducer },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const selectCases = (state: RootState) => state.cases.items
export const selectCasesLoaded = (state: RootState) =>
  state.cases.status === 'loaded'
export const selectOpenCount = (state: RootState) =>
  state.cases.items.filter(c => c.status === 'open').length
