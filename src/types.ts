enum StageStatus{
    LOCKED = "locked",       //대기
    CURRENT = "current",     //진행
    COMPLETED = "completed", //완료
    BOSS = "boss"
}
interface Lesson{
    title:string      //레슨 제목
    subtitle:string   //레슨 부제목
    content:string    //레슨 내용
    addition:string   //레슨 추가 정보
}
interface Stage{
    id:number
    icon:string
    subject:string
    status:StageStatus
    is_boss:boolean
    is_treasure:boolean
    lesson:Lesson
}
interface Scenario{
    id:number
    title:string
    subtitle:string
    stages:Stage[]
}

export { StageStatus }
export type { Stage, Scenario }