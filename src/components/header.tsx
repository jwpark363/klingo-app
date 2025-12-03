import styled from "styled-components";

const MainBox = styled.div`
    padding: 15px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #f0f0f0;
    background: linear-gradient(to bottom, #fff, #fafafa);
`;

const Logo = styled.div`
    font-size: 24px;
    font-weight: 700;
    span {
        color: #58cc02;
    }
`;

const Stats = styled.div`
    display: flex;
    gap: 8px;
    align-items: center;
    font-size: 13px;
    flex-wrap: wrap;
    @media (max-width: 360px) {
        gap: 6px;
        font-size: 11px;
    }
`;

const StatItem = styled.div`
    display: flex;
    align-items: center;
    gap: 4px;
    background: white;
    padding: 5px 8px;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
`;

const Fire = styled.span`
    color: #ff9600;
`;

const ProfileIcon = styled.div`
    width: 32px;
    height: 32px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    color: white;
    font-weight: 600;
`;

export default function Header(){
    return(
    <MainBox>
        <Logo><span>K-</span>Lingo</Logo>
        <Stats>
            <StatItem>
                <Fire>🔥</Fire>
                <span>12</span>
            </StatItem>
            <StatItem>
                <span>💎</span>
                <span>1140</span>
            </StatItem>
            <StatItem>
                <span>🛡️</span>
            </StatItem>
            <ProfileIcon>KS</ProfileIcon>
        </Stats>
    </MainBox>
    )
}