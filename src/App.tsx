import Header from "./components/header"
import StatusBar from "./components/status_bar"
import Scenario from "./components/scenario"
import Bottom from "./components/bottom"
import Stage from "./components/stage"
import { useState } from "react"
import styled from "styled-components"
import { useStageStore } from "./zustand"

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  background: white;
  min-height: 100vh;
  position: relative;
  box-shadow: 0 0 40px rgba(0,0,0,0.2);
  @media (max-width: 480px) {
          max-width: 100%;
          box-shadow: none;
  }
`;

function App() {
  // const scenario_id = useStageStore(state => state.scenario_id);
  const stage_id = useStageStore(state => state.stage_id);

  return (
    <Container>
      {/* <StatusBar /> */}
      <Header />
      {stage_id === 0 ? <Scenario /> : null }
      {stage_id !== 0 ? <Stage stage_id={stage_id}/> : null}
      <Bottom />
    </Container>
  )
}

export default App
