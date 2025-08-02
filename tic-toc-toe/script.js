let boxes = document.querySelectorAll(".box");
let newgame = document.querySelector("#new-btn");
let reset = document.querySelector(".reset-btn")
let msgcontainner = document.querySelector(".msg-containner");
let msg = document.querySelector(".msg");

let turnO = true  //player x , player O
let count = 0;

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            turnO = false
        }
        else {
            box.innerText = "X";
            turnO = true
        }
        box.disabled = true
        let iswinner = checkwinner();
        count++;
        if (count === 9 && !iswinner) {
            gamedraw()
        }
    })
})
let winnerpattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
]

function disablebox() {

    for (let box of boxes) {
        box.disabled = true;

    }
}
function enablebox() {

    for (let box of boxes) {
        box.disabled = false;
        box.innerText = ""
    }


}
function gamedraw() {
    msg.innerText = `game draw`;
    msgcontainner.classList.remove("hide");
    disablebox()
}
function winner(val) {
    msg.innerText = `congratulation winner is ${val}`;
    msgcontainner.classList.remove("hide")
    disablebox();
}
function checkwinner() {

    for (let pattern of winnerpattern) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        // console.log(posval1)
        // console.log(posval2)
        // console.log(posval3)
        if (pos1Val != "" && pos2Val != "" && pos3Val == "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                winner(pos1Val)
                return true;
            }
        }
    }

}
function resetgame() {
    turnO = true
    count = 0;
    enablebox();
    msgcontainner.classList.add("hide")
}
reset.addEventListener("click", resetgame);
newgame.addEventListener("click", resetgame)