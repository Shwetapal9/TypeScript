// var userData= {
//     name: "John Doe",
//     age: 30,
//     isAdmin: true
// }

var userData:{
    name: string,
    age: number,
    company: string,
} = {
    name: "Shweta",
    age: 27,
    company: "ABC"
}


// when no fixed values then

var data: {
    [key:string]: string | number | undefined
} = {}

data.name = "Sam";
data.age = 26;
data.company = "JioStar";
data.color = "fair"

console.log("data:",data);