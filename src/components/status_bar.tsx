import styled from "styled-components";

const MainBox = styled.div`
    padding: 10px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    background: white;
`;

const AppName = styled.div`
    font-weight: 600;
`;

const StatusIcons = styled.div`
    display: flex;
    gap: 5px;
    align-items: center;
`;


export default function StatusBar(){
    return(
        <MainBox>
            <AppName>K-Lingo</AppName>
            <StatusIcons>📶 📡 🔋</StatusIcons>
        </MainBox>
    )
}