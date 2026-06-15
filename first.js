// const std={
//     fName:"gourav",
//     age:17,
//     ispass:"true",

// }
// std["age"]=14
// console.log(std["age"])
// console.log(std["fName"])
// let gameNum=25;
// let Usernum=prompt("enter num")
// while(Usernum!= gameNum){
//     Usernum=promt("wrong number,enter again:");
// }
// console.log("congrats");
// let marks=[54,44,87,99,10]
// let sum=0
// for(let  i=0;i<marks.length;i++){
//     console.log(marks[i])
//     sum+=marks[i]
//     console.log(sum)
    

// }
// let avg=sum/marks.length
// console.log(avg)
// let price = [250, 344, 455, 290, 300];
// let idx = 0;

// for (let val of price) {
//     console.log(`value at index ${idx} = ${val}`);
//     idx++;
// }
// let nums=[122,33,44,55];
//     let res = nums.filter((nums)=> {
//         return nums>50;
// });
// console.log(res)
// Select first element having class "heading"
// let heading = document.querySelector(".heading");
// console.log("First heading:", heading);

// // Select paragraph (there is no <p> in your HTML)
// let element = document.querySelector("p");
// console.log("Paragraph:", element); // null

// // Select all elements having class "heading"
// let allElements = document.querySelectorAll(".heading");
// console.log("All headings:", allElements);

// // Select div
// let div = document.querySelector("div");
// console.log("Div:", div);
// document.body.innerHTML;
// div.innerHTML="<div>inner div</div>";
// let h2 = document.querySelector("h2");

// console.log(h2.innerText);

// h2.innerText += " from uni stds";
// let divs = document.querySelectorAll(".box");

// let idx = 1;

// for (let div of divs) {
//     div.innerText = `new value ${idx}`;
//     idx++;
// }
// let div=document.querySelector("div")
// div.style.backgroundColor= "green";
// let newbtn=document.querySelector("button");
// div.prepend(newbtn);
// let newHeading = document.createElement("h1");
// newHeading.textContent = "Hi! Gourav this side";
// document.body.prepend(newHeading);
// console.log("first.js loaded");
// let mode = document.querySelector("#Mode");
// let body = document.querySelector("body");

// let curr = "dark";

// mode.addEventListener("click", () => {
//     if (curr === "dark") {
//         body.classList.remove("dark");
//         body.classList.add("light");
//         curr = "light";
//     } else {
//         body.classList.remove("light");
//         body.classList.add("dark");
//         curr = "dark";
//     }

//     console.log(curr);
// });
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#Reset");

let turnO = true;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if(box.innerText !== ""){
            return;
        }

        if(turnO){
            box.innerText = "O";
            turnO = false;
        }
        else{
            box.innerText = "X";
            turnO = true;
        }

        checkWinner();
    });
});

function checkWinner() {

    for(let pattern of winPatterns){

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 !== "" && pos2 !== "" && pos3 !== ""){

            if(pos1 === pos2 && pos2 === pos3){

                alert(`Winner is ${pos1}`);

                disableBoxes();
                return;
            }
        }
    }

    checkDraw();
}

function disableBoxes(){
    boxes.forEach((box) => {
        box.disabled = true;
    });
}

function enableBoxes(){
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    });
}

function checkDraw(){

    let filledBoxes = 0;

    boxes.forEach((box) => {
        if(box.innerText !== ""){
            filledBoxes++;
        }
    });

    if(filledBoxes === 9){

        let winnerFound = false;

        for(let pattern of winPatterns){

            let pos1 = boxes[pattern[0]].innerText;
            let pos2 = boxes[pattern[1]].innerText;
            let pos3 = boxes[pattern[2]].innerText;

            if(
                pos1 !== "" &&
                pos1 === pos2 &&
                pos2 === pos3
            ){
                winnerFound = true;
            }
        }

        if(!winnerFound){
            alert("Match Draw!");
        }
    }
}

resetBtn.addEventListener("click", () => {
    turnO = true;
    enableBoxes();
});