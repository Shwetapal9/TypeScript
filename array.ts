// Array-> Collection of same Data type

let num: number[] = [1,2,3,4,5];
let user: Array<string> = ["Alice", "Bob"]
user.push("Rohan")

console.log(num,user)

//Read Only Arrays prevents array from modification

var college: ReadonlyArray<string> = ["IET", "Amity"];

//college.push("DTU").   --> not Allowed on readonly arrays
