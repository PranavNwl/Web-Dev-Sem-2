// Task-1
const profile = document.getElementById("profile");
profile.style.backgroundColor="red";
profile.style.padding="15px";
profile.style.textAlign="center";

// Task-2
// const highlight= document.getElementsByClassName("important");
// console.log(hightlight)
// for(let i=0; i<XMLDocument.length;i++){
//     x[i].style.color="red"
// }
// TASK3
document.getElementsByTagName("p");
console.log(task3);
for (let i=0; i<task3.length;i++){
    if(i%2===0){
        task3[i].style.color="blue"
    }
    else{
        task3[i].style.color="green"
    }
}
task3[task3.length-1].length.fontWeight="bold";


// task5

const section = document.getElementById("content");
const task5 = section.querySelectorAll("p");

for (let i = 0; i < task5.length; i++) {
    task5[i].style.color = "purple";
}

