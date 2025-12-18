import styled from "styled-components"
import { useStageStore } from "../zustand";
import { useEffect, useState } from "react";
import { scenario_data } from "../data/data";
import type { Stage } from "../types";

const Header = styled.div`
    padding: 15px 20px;
    display: flex;
    align-items: center;
    gap: 15px;
    background: white;
`;
const BackBtn = styled.div`
    font-size: 24px;
    cursor: pointer;
    color: #666;
`;
const ProgressBar = styled.div`
    flex: 1;
    height: 12px;
    background: #e5e5e5;
    border-radius: 10px;
    overflow: hidden;
    position: relative;
`;
const ProgressFill = styled.div`
    height: 100%;
    background: linear-gradient(90deg, #58cc02, #a0e86f);
    width: 80%;
    border-radius: 10px;
    transition: width 0.3s;
`;
const Hearts = styled.div`
    color: #ff4b4b;
    font-size: 18px;
    display: flex;
    align-items: center;
    gap: 3px;
`;
const StageContent = styled.div`
    padding: 20px;
    height: calc(100% - 140px);
    overflow-y: auto;
    background: linear-gradient(to bottom, #fafafa, #fff);
    padding-top: 30px;
`;
const ExerciseCard = styled.div`
    background: linear-gradient(135deg, #1cb0f6, #0d8ac7);
    border-radius: 20px;
    padding: 30px 20px;
    color: white;
    text-align: center;
    margin: 30px 20px 20px;
    box-shadow: 0 8px 20px rgba(28, 176, 246, 0.3);
`;
const GuideAvata = styled.div`
    width: 90px;
    height: 90px;
    margin: 0 auto 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 60px;
    filter: drop-shadow(0 4px 10px rgba(0,0,0,0.2));
`;
const CardTitle = styled.div`
    font-size: 20px;
    font-weight: 700;
    margin: 15px 0 8px;
`;
const CardSubtitle = styled.div`
    font-size: 13px;
    opacity: 0.9;
    margin-bottom: 20px;
`;
const CardSentence = styled.div`
    font-size: 24px;
    font-weight: 700;
    margin: 20px 0 10px;
    line-height: 1.4;
`;
const Pronunciation = styled.div`
    font-size: 12px;
    opacity: 0.8;
    font-style: italic;
`;
const AudioButton = styled.button`
    background: white;
    border: none;
    border-radius: 25px;
    padding: 12px 28px;
    font-size: 14px;
    font-weight: 600;
    color: #1cb0f6;
    cursor: pointer;
    margin-top: 20px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    transition: transform 0.2s;
    &:hover{
        transform: scale(1.05);
    }
`;
const MicControls = styled.div`
    display: flex;
    gap: 15px;
    justify-content: center;
    align-items: center;
    margin: 25px 20px;
`;
const SkipMic = styled.div`
    background: white;
    color: #999;
    font-size: 11px;
    padding: 12px 18px;
    border-radius: 12px;
    border: 2px dashed #ddd;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    line-height: 1.3;
    box-shadow: 0 2px 8px rgba(0,0,0,0.05);
`;
const MicButton = styled.button`
    width: 70px;
    height: 70px;
    border-radius: 50%;
    border: none;
    background: linear-gradient(135deg, #e53935, #c62828);
    color: white;
    font-size: 32px;
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(229, 57, 53, 0.4);
    transition: all 0.2s;
    &:hover{
        transform: scale(1.1);
        box-shadow: 0 8px 25px rgba(229, 57, 53, 0.6);
    }
`;

const ResultBox = styled.div`
    border: 3px solid #58cc02;
    border-radius: 15px;
    padding: 20px;
    margin: 20px;
    background: linear-gradient(to bottom, #f0fff4, #e8f5e9);
    box-shadow: 0 4px 15px rgba(88, 204, 2, 0.2);
`;
const ResultHeader = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    color: #58cc02;
    font-weight: 700;
    margin-bottom: 12px;
    font-size: 15px;
`;
const ActionButtons = styled.div`
    display: flex;
    gap: 12px;
    margin: 20px;
`;
const RetryButton = styled.button`
    flex: 1;
    background: white;
    border: 2px solid #e5e5e5;
    border-radius: 15px;
    padding: 16px;
    font-size: 15px;
    font-weight: 700;
    color: #666;
    cursor: pointer;
    transition: all 0.2s;
    &:hover{
        border-color: #58cc02;
        color: #58cc02;
    }
`;
const ContinueButton = styled.button`
    flex: 1;
    background: linear-gradient(135deg, #58cc02, #7ed321);
    border: none;
    border-radius: 15px;
    padding: 16px;
    font-size: 15px;
    font-weight: 700;
    color: white;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(88, 204, 2, 0.3);
    transition: all 0.2s;
    &:hover{
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(88, 204, 2, 0.4);
    }
`;
const Score = styled.span`
    font-size: 42px;
    font-weight: 800;
    color: #333;
    margin-right: 8px;
`;
const ScoreLabel = styled.span`
    color: #ff9600;
    font-weight: 700;
    font-size: 18px;
`;
const Tip = styled.span`
    font-size: 13px;
    color: #555;
    margin-top: 10px;
    font-weight: 500;
`;
interface StageProp{
    stage_id:number
}
export default function Stage({stage_id}:StageProp){
    const [stage_data, setStageData] = useState<Stage|null>(null);
    // const [scenario_id, stage_id] = useStageStore(state => [state.scenario_id, state.stage_id]);
    const clearStage = useStageStore(state => state.clearStage);

    useEffect(() => {
        if(stage_id != 0){
            const _stages = scenario_data.stages.filter(stage => stage.id === stage_id);
            if(_stages.length > 0)
                setStageData(_stages[0])
        }
    },[stage_id])
    console.log(stage_data);
    return(
    <div>
        <Header>
            <BackBtn onClick={()=>clearStage()}>←</BackBtn>
            <ProgressBar>
                <ProgressFill></ProgressFill>
            </ProgressBar>
            <Hearts>❤️ 4</Hearts>
        </Header>
        <StageContent>
            <ExerciseCard>
                <GuideAvata>🐯</GuideAvata>                
                <CardTitle>[{stage_data?.lesson.title}]</CardTitle>
                <CardSubtitle>{stage_data?.lesson.subtitle}</CardSubtitle>
                <CardSentence>{stage_data?.lesson.content}</CardSentence>
                <Pronunciation>({stage_data?.lesson.addition})</Pronunciation>
                <AudioButton>🔊 음성 듣기</AudioButton>
            </ExerciseCard>

            <MicControls>
                <SkipMic>공글 듬...▲<br/>(데테 시하멱 경빙)</SkipMic>
                <MicButton>🎤</MicButton>
            </MicControls>

            <ResultBox>
                <ResultHeader>
                    <span>⭐</span>
                    <span>평수 결과</span>
                </ResultHeader>
                <div>
                    <Score>92</Score><ScoreLabel>점 위유</ScoreLabel>
                </div>
                <Tip>+시 피티드: 발듬이 아주 잃았네다!</Tip>
            </ResultBox>

            <ActionButtons>
                <RetryButton>재시도</RetryButton>
                <ContinueButton>다음으드</ContinueButton>
            </ActionButtons>
        </StageContent>
    </div>
    )
}