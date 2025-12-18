import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface StageStore {
  scenario_id: number
  stage_id: number
  setScenario: (id:number) => void
  setStage: (id:number) => void
  clearStage: () => void
}

const useStageStore = create(
    persist<StageStore>(
        (set) => ({
            scenario_id: 1,
            stage_id: 0,
            setScenario: (id) => set({ scenario_id: id }),
            setStage: (id) => set({ stage_id: id }),
            clearStage: () => set({stage_id:0}),
        }),
        {
            name: 'klingo-stage', // localStorage key
        }        
    )
)

export { useStageStore }