let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let newBtn=document.querySelector("#new-btn");
let msgConatainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turn0=true;
let count=0;
const winPattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [3,4,5],
    [1,4,7],
    [6,7,8],
    [2,5,8],
    [2,4,6],
];
const resetGame=()=>{
    turn0=true;
    count=0;
    enableboxes();
    msgConatainer.classList.add("hide");
}
boxes.forEach((box)=> {
    box.addEventListener("click" , ()=> {
if(turn0){
    box.innerText="0";
    turn0=false;
}else{
  box.innerText="X";
  turn0=true;
}
box.disabled=true;
count++;

let isWinner =checkWinner();
if(count===9 && !isWinner){
gameDraw();
}
    });
});

const gameDraw = () => {
  msg.innerText = `Game was a Draw.`;
  msgConatainer.classList.remove("hide");
  disableboxes();
};

const disableboxes=()=>{
    for(let box of boxes ){
        box.disabled=true;
    }
};
const enableboxes=()=>{
    for(let box of boxes ){
        box.disabled=false;
        box.innerText="";
    }
}
const showWinner=(winner)=>{
    msg.innerText=`Congratuations ! Winner is ${winner}`
    msgConatainer.classList.remove("hide");
    disableboxes();
}
const checkWinner=()=>{
    for(let pattern of winPattern) {
        let pos1Val=boxes[pattern[0]].innerText;
         let pos2Val=boxes[pattern[1]].innerText;
          let pos3Val=boxes[pattern[2]].innerText;

          if(pos1Val !="" && pos2Val !="" && pos3Val !=""){
            if(pos1Val==pos2Val && pos2Val==pos3Val){    
            showWinner(pos1Val);
            }
          }
    }
};
newBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);