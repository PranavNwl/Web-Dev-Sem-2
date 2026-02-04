// const para= document.createElement("p")
// para.textContent= " those kids are idiots execute them";
// console.log(para);
// // document.getElementById("content").appendChild(para)
// document.querySelector("#content p").remove
//  //  to add and set the attribute in the tag
const image= document.createElement("img");
image.setAttribute("src", "https://media.newyorker.com/photos/5909741d2179605b11ad8004/master/pass/Trammell-Kanye-West-Madison-Square-Garden.jpg")
image.setAttribute("alt","JavaScript")
const gallery= document.getElementById("gallery");
gallery.appendChild(image);
let date= new Date();
console.log(date)
setInterval(()=>{
    let date= new Date();
    console.log(date);
    let hour= date.getHours();
    let min = date.getMinutes();
    let seconds= date.getSeconds
    const clock= document.getElementById("digi-clock");
    // clock.textContent= hour + ":" + min+ ":"+seconds;
    clock.textContent = `${hour}:${min}:${sec}`;
},1000)