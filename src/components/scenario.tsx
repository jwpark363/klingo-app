import styled from "styled-components";
import { StageStatus, type Scenario } from "../types"

const scenario_data : Scenario = { // Scenario = Unit
    id: 1,                  // Scenario ID
    title:"#1 기본 인사",    // Scenario Title
    subtitle:"#1 Basic Greetings",
    stages: [
        {
            id:1,
            lesson:"오늘도 힘차 공부 할까?",
            status:StageStatus.COMPLETED
        },
        {
            id:2,
            lesson:"연습하기",
            status:StageStatus.CURRENT
        },
        {
            id:3,
            lesson:"이야기",
            status:StageStatus.LOCKED
        },
        {
            id:4,
            lesson:"보물 상자",
            status:StageStatus.LOCKED
        },
    ]
}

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

const LessonStage = styled.div<{$direction:number, $status:StageStatus}>`
    position: relative;
    margin: 50px 0;
    display: flex;
    justify-content: ${props => (props.$direction % 4 == 1) ? "flex-end" : 
                                (props.$direction % 4 == 3) ? "flex-start" : "center" };
    padding-right: ${props => (props.$direction % 4 == 3) ? "30px" : "0px" };
    padding-left: ${props => (props.$direction % 4 == 1) ? "30px" : "0px" };
    align-items: center;
    z-index: 5;
    background: ${props => (props.$status == StageStatus.COMPLETED) ? "linear-gradient(135deg, #58cc02, #7ed321)":
                           (props.$status == StageStatus.CURRENT) ? "linear-gradient(135deg, #ff9600, #ffc107)":
                           (props.$status == StageStatus.LOCKED) ? "#d0d0d0": ""};

    @media (max-width: 360px) {
        padding-left: 15px;
    }
`;

const LessonNode = styled.div`
    width: 70px;
    height: 70px;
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

export default function Scenario(){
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
                <LessonStage $direction={index} $status={stage.status} key={stage.id}>
                    <LessonNode>
                        ✓
                        <LessonLabel>{stage.lesson}</LessonLabel>
                    </LessonNode>
                </LessonStage>
        )
    }
           </GamePath>
        </MainBox>

    )
}