// 定義一個介面 (interface) PersonInter，用來規範「人員」物件應該有哪些屬性與類型
//限制單個人的
interface PersonInter {
    // id 屬性：用來識別每一個人，型別為 string (字串)
    id: string,
    // name 屬性：存放人的姓名，型別為 string (字串)
    name: string,
    // age 屬性：存放人的年齡，型別為 number (數字)
    age: number,

    x?: number
    // 補充說明：
    // - interface 是 TypeScript 用來建立型別規範的關鍵字，常用於描述物件的結構。
    // - 使用介面規範物件內容，可以讓編譯器協助你檢查型別正確性，減少錯誤發生。
    // - 當你有一個變數型別為 PersonInter，就必須同時有 id、name、age 這三個屬性，且型別需正確。
}

//限制一堆人的
// 定義一個自定義類型 Persons，用來規範「人員」陣列應該有哪些屬性與類型
export type Persons = PersonInter[]

