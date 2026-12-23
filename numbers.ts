// var var_name: data_type = value

var num1: number = 10
var num2: number = 20;
var num3: number = 30;
var total = num1+ num2 + num3;
console.log("total:", total)


// decimal, binary etc

// var item:number = 0001

var oct :number = 0o100001;
var hexa: number = 0x00001
var bin: number = 0b00001


//Type Inference : the process of auto detecting the type of any variable

var data = 30
data = 40;
// data="Shweta" --> not allowed
var new_data : number | string = 30 // multiple data from APIs