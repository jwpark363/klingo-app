import Header from "./components/header"
import StatusBar from "./components/status_bar"
import Scenario from "./components/scenario"
import Bottom from "./components/bottom"
import Stage from "./components/stage"
import { useState } from "react"

function App() {
  const [scenario_id, setScenario] = useState(1);
  const [stage_id, setStage] = useState(0); //0 : 시나리오의 전체 스테이지, 1~ : 해당 스테이지
  return (
    <>
      <StatusBar />
      <Header />
      {stage_id === 0 ? <Scenario /> : null }
      {stage_id !== 0 ? <Stage /> : null}
      <Bottom />
    </>
  )
}

export default App
