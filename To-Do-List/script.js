

let input = document.querySelector("#input-box")
let listcon = document.querySelector(".list-containner")
let btn = document.querySelector("#btn");


btn.addEventListener("click", () => {
    if (input.value === "") {
        alert("Something Went wrong");
    }
    else {
        let el = document.createElement("li");
        el.innerHTML = input.value;
        listcon.appendChild(el)
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        el.appendChild(span)
    }
    input.value = " "
    savedata()
})

listcon.addEventListener("click",function(e){
    if(e.target.tagName==="LI")
    {
        e.target.classList.toggle("checked")
        savedata()
    }
    else if(e.target.tagName==="SPAN")
    {
        e.target.parentElement.remove();
        savedata()
    }
})

function savedata()
{
    localStorage.setItem("data",listcon.innerHTML);
}
function show()
{
   listcon.innerHTML=localStorage.getItem("data")
}
show()