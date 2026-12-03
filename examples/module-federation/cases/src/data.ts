export interface Case {
  id: string
  applicant: string
  type: string
  received: string
}

export const caseTypes = [
  'Arbetstillstånd',
  'Uppehållstillstånd',
  'Medborgarskap',
]

export const cases: Case[] = [
  {
    id: 'A-1001',
    applicant: 'Ada Lind',
    type: 'Arbetstillstånd',
    received: '2026-10-02',
  },
  {
    id: 'A-1002',
    applicant: 'Omar Nilsson',
    type: 'Uppehållstillstånd',
    received: '2026-10-14',
  },
  {
    id: 'A-1003',
    applicant: 'Mei Berg',
    type: 'Medborgarskap',
    received: '2026-11-03',
  },
]
