import styled from "styled-components";
import { StageStatus, type Scenario } from "../types"
import { scenario_data } from "../data/data";
import { useStageStore } from "../zustand";

const MainBox = styled.div`
    padding: 20px;
    flex: 1;
    overflow-y: auto;
    background: linear-gradient(to bottom, #fafafa, #fff);
    padding-bottom: 100px;
    @media (max-width: 360px) {
        padding: 15px;
    }
`;

const Greeting = styled.div`
    font-size: 22px;
    font-weight: 600;
    margin-bottom: 20px;
    color: #333;
    @media (max-width: 360px) {
        font-size: 18px;
    }
`;
const UnitHeader = styled.div`
    text-align: center;
    margin: 30px 0 20px;
    padding: 15px;
    background: white;
    border-radius: 15px;
    box-shadow: 0 3px 12px rgba(0,0,0,0.08);
`;

const UnitTitle = styled.div`
    font-size: 18px;
    font-weight: 700;
    color: #333;
    margin-bottom: 5px;
    @media (max-width: 360px) {
            font-size: 16px;
    }
`;

const UnitSubtitle = styled.div`
    font-size: 13px;
    color: #666;
    @media (max-width: 360px) {
        font-size: 11px;
    }
`;

const GamePath = styled.div`
    position: relative;
    padding: 40px 0;
    min-height: 600px;
`;

const LessonStage = styled.div<{$direction:number}>`
    position: relative;
    margin: 50px 0;
    display: flex;
    align-items: center;
    z-index: 5;

    justify-content: ${props => (props.$direction % 4 == 1) ? "flex-end" : 
                                (props.$direction % 4 == 3) ? "flex-start" : "center" };
    padding-right: ${props => (props.$direction % 4 == 1) ? "30px" : "0px" };
    padding-left: ${props => (props.$direction % 4 == 3) ? "30px" : "0px" };
    @media (max-width: 360px) {
        padding-left: 15px;
    }
`;

const LessonNode = styled.div<{$status:StageStatus,$is_boss:boolean, $is_traasure:boolean}>`
    width: ${props => (props.$is_boss) ? "85px":"70px"};
    height: ${props => (props.$is_boss) ? "85px":"70px"};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
    position: relative;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0,0,0,0.15);
    z-index: 10;
    background: ${props => (props.$status == StageStatus.COMPLETED) ? "linear-gradient(135deg, #58cc02, #7ed321)":
                           (props.$status == StageStatus.CURRENT) ? "linear-gradient(135deg, #ff9600, #ffc107)":
                           (props.$status == StageStatus.LOCKED) ? "#d0d0d0": 
                           (props.$status == StageStatus.BOSS) ? "linear-gradient(135deg, #e53935, #c62828)": ""};
    box-shadow: ${props => (props.$status == StageStatus.CURRENT) ? "0 6px 20px rgba(255, 150, 0, 0.4)":""};
    box-shadow: ${props => (props.$is_boss) ? "0 8px 25px rgba(229, 57, 53, 0.4)": ""};
    background: ${props => (props.$is_traasure) ? "linear-gradient(135deg, #ffd700, #ffed4e)":""};

    cursor: ${props => (props.$status == StageStatus.LOCKED) ? "not-allowed":""};

    &:hover{
        transform: scale(1.1);
    }
`;
const LessonLabel = styled.div`
    position: absolute;
    top: 80px;
    background: white;
    padding: 6px 12px;
    border-radius: 8px;
    font-size: 11px;
    white-space: nowrap;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    font-weight: 600;
`;
const GuideAvata = styled.div`
    position: absolute;
    top: -40px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 45px;
    animation: bounce 2s infinite;
`;
const GuideBubble = styled.div<{$direction:number}>`
    position: absolute;
    background: white;
    border: 2px solid #58cc02;
    border-radius: 15px;
    padding: 8px 15px;
    font-size: 13px;
    white-space: nowrap;
    box-shadow: 0 3px 10px rgba(0,0,0,0.1);
    top: -30px;
    right: ${props => (props.$direction % 4 == 1) ? "20px" : 
                      (props.$direction % 4 == 3) ? "-148px" : "-64px" };

`;
export default function Scenario(){
    // const stage_id = useStageStore(state => state.stage_id);
    const setStage = useStageStore(state => state.setStage)
    return(
        <MainBox>
            <Greeting>한글사랑, 김철수님!</Greeting>
            
            <UnitHeader>
                <UnitTitle>{scenario_data.title}</UnitTitle>
                <UnitSubtitle>{scenario_data.subtitle}</UnitSubtitle>
            </UnitHeader>
            <GamePath>
    {
        scenario_data.stages.map((stage, index) =>
                <LessonStage $direction={index} key={stage.id} onClick={() => setStage(stage.id)}>
                    <LessonNode $status={stage.status} $is_boss={stage.is_boss} $is_traasure={stage.is_treasure}>
                        {stage.icon}
                        {stage.status === StageStatus.CURRENT ? <GuideAvata>
                            🐯<GuideBubble $direction={index}>오늘도 열심히 공부합시다!</GuideBubble>
                        </GuideAvata>:null}
                        <LessonLabel>{stage.subject}</LessonLabel>
                    </LessonNode>
                </LessonStage>
        )
    }
           </GamePath>
        </MainBox>

    )
}