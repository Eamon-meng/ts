// 变量声明
let var_bool: boolean | true | false
let var_num: number | 123 | 345
let var_str: string | "qwe"

let var_func: Function | (() => {})
let var_obj: object | {}
let var_arr: []

let var_oth: undefined | null | any | unknown

// 引用类型，赋值的时候是把值的地址（引用）传递
// 值类型，赋值的时候是把值复制过去

let ta = 10
let tb = ta // 复制

tb++

console.log(ta);    // 10
console.log(tb);    // 11

let oa = { num: 10 }
// ob.num++

console.log(oa.num);    // 10
// console.log(ob.num);    // 11

// 变量赋值
var_bool = false

let aa: string = "qwe"

// 函数声明
function func1(param1: unknown): any {
    switch (typeof param1) {
        case "number":
            param1 + 10
            break;
        default:
            break;
    }
}

let func2 = (param1: any): any => {
    return "asd"
}

// 函数使用
func1("qwe")
func2("qwe")

// 对象声明
interface inter1 {
    prop1: any
    prop2: any
}

type inter2 = {
    prop1: any
    prop2: any
} | true

class Name {

    // 成员变量
    firstName: string
    lastName: string

    // 构造函数：自定义逻辑
    constructor(name: string) {
        let arr = name.split("·")
        this.firstName = arr[0]
        this.lastName = arr[1]
    }
}

let strs: string[] = [
    'qwe', 'qweqwe', 'qweqwewqe'
]

// 对象使用 属性名：属性值
let obj1: inter1 = {
    prop1: '12',
    prop2: true
}
obj1.prop2

let obj2: Name = new Name("qwe·asd")
obj2.firstName
obj2.lastName

// 对象是类或者接口的实例
// 类或接口是对象的类型
// let 对象: 类 | 接口

// 声明 变量 赋值 表达式（的计算结果）
let a = 1 + 1

// 复杂结构
let arr: {
    str: string
    arr: {
        str: string
    }[]
}[][][]

let coord: number[][][]

// 参数
function funca( // 函数
    qwe: string, // 参数名：参数类型
    asd: any,
    zxc: string
) {

}

funca(
    "POST",  //参数值
    {
        "": ""
    },
    ""
)
// 函数头(参数名：参数类型)
function funcb(zxc: { qwe: any, asd: any, zxc: any }) {

}

// fetch({
//     method: "POST",
//     headers: {
//         "": ""
//     },
//     body: ""
// })

// 泛型
type ApiResponse<DATA> = {
    code: number
    data: DATA
    message: string
}


function api1(): ApiResponse<string> {
    return {
        code: 1,
        data: "qweqwe",
        message: ""
    }
}

function api2(): ApiResponse<number> {
    return {
        code: 1,
        data: 123,
        message: ""
    }
}

function api3(): ApiResponse<{}> {
    return {
        code: 1,
        data: {},
        message: ""
    }
}


const resp = api3()
resp.data


const jsonText = `{
  "browsers": {
    "firefox": {
      "name": "Firefox",
      "pref_url": "about:config",
      "releases": {
        "1": {
          "release_date": "2004-11-09",
          "status": "retired",
          "engine": "Gecko",
          "engine_version": "1.7"
        }
      }
    }
  }
}`;

console.log(JSON.parse(jsonText));