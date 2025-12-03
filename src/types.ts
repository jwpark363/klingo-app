enum StageStatus{
    LOCKED = "locked",       //대기
    CURRENT = "current",     //진행
    COMPLETED = "completed", //완료
}

interface Stage{
    id:number
    lesson:string
    status:StageStatus
}
interface Scenario{
    id:number
    title:string
    subtitle:string
    stages:Stage[]
}

export { StageStatus }
export type { Stage, Scenario }