// TDZ: when we declare the variable with let and const witout its proper initialiation
//      then the variable lies in temporal dead zone until proper initialiation.



let marks= [1,2,3,4,5,6,7,8,9,10]
let res= marks.filter((x)=>x>16);
console.log(res,"pass")
    

let marks= [1,2,3,4,5,6,7,8,9,10];
let res= marks.filter((x)=>{
    if (x>=16){
        console.log(x,"pass")
    }
    else{
        console.log(x,"fail")
    }
});
// Q2 find the sum of all the elements inside an array with for loop

let arr=[1.2.3.4.5]
let sum= 0
for (let i=0; i<=arr.length;i++){
    sum=sum+arr[i];
}
console.log(sum)
// types of function 