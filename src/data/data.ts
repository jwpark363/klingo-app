import { StageStatus, type Scenario } from "../types"

const scenario_data : Scenario = { // Scenario = Unit
    id: 1,                  // Scenario ID
    title:"#1 기본 인사",    // Scenario Title
    subtitle:"#1 Basic Greetings",
    stages: [
        {
            id:1,
            icon:"✓",
            subject:"오늘도 힘차 공부 할까?",
            status:StageStatus.BOSS,
            is_boss:false,
            is_treasure:false,
            lesson:{
                title:"말하기연습",
                subtitle:"아래 글자를 읽고 이야기해보세요.",
                content:"책이 책상위에 있습니다.",
                addition:"chaegi chaeksangwie issseupnida. "
            }
        },
        {
            id:2,
            icon:"🎯",
            subject:"연습하기",
            status:StageStatus.COMPLETED,
            is_boss:false,
            is_treasure:false,
            lesson:{
                title:"말하기연습",
                subtitle:"아래 글자를 읽고 이야기해보세요.",
                content:"책이 책상위에 있습니다.",
                addition:"chaegi chaeksangwie issseupnida. "
            }
        },
        {
            id:3,
            icon:"📚",
            subject:"이야기",
            status:StageStatus.CURRENT,
            is_boss:false,
            is_treasure:false,
            lesson:{
                title:"말하기연습",
                subtitle:"아래 글자를 읽고 이야기해보세요.",
                content:"책이 책상위에 있습니다.",
                addition:"chaegi chaeksangwie issseupnida. "
            }
        },
        {
            id:3,
            icon:"💰",
            subject:"보물 상자",
            status:StageStatus.LOCKED,
            is_boss:true,
            is_treasure:true,
            lesson:{
                title:"말하기연습",
                subtitle:"아래 글자를 읽고 이야기해보세요.",
                content:"책이 책상위에 있습니다.",
                addition:"chaegi chaeksangwie issseupnida. "
            }
        },
        {
            id:4,
            icon:"🔒",
            subject:"잠금 상자",
            status:StageStatus.LOCKED,
            is_boss:false,
            is_treasure:false,
            lesson:{
                title:"말하기연습",
                subtitle:"아래 글자를 읽고 이야기해보세요.",
                content:"책이 책상위에 있습니다.",
                addition:"chaegi chaeksangwie issseupnida. "
            }
        },
    ]
}

export { scenario_data }