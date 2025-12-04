import styled from "styled-components"

const MainBox = styled.div`
    position: absolute;
    bottom: 0;
    width: 100%;
    display: flex;
    justify-content: space-around;
    padding: 12px 0 20px;
    border-top: 1px solid #f0f0f0;
    background: white;
`;

const NavItem = styled.div`
    text-align: center;
    color: #999;
    font-size: 11px;
    cursor: pointer;
    transition: all 0.2s;
    &:hover{
        color: #58cc02;
    }
`;

const NavIcon = styled.div`
    font-size: 24px;
    margin-bottom: 3px;
`;

export default function Bottom(){
    return (
        <MainBox>
            <NavItem>
                <NavIcon>📚</NavIcon>
                <div>학습</div>
            </NavItem>
            <NavItem>
                <NavIcon>📊</NavIcon>
                <div>복습</div>
            </NavItem>
            <NavItem>
                <NavIcon style={{fontSize:"32px", color:"#58cc02"}}>●</NavIcon>
            </NavItem>
            <NavItem>
                <NavIcon>🛒</NavIcon>
                <div>상점</div>
            </NavItem>
            <NavItem>
                <NavIcon>👤</NavIcon>
                <div>프로필</div>
            </NavItem>
        </MainBox>
    )
}