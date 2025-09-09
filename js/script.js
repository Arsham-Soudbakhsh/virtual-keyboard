let li = document.querySelectorAll("li")
//console.log(li);
let title =document.querySelector(".title")
//console.log(title);


document.addEventListener("keyup",(event)=>{
    console.log(event.key);
    if (event.key !== "Backspace") {
        title.append(event.key)
        
    }
    console.log(title.innerHTML);
    
    if (event.key === "Backspace") {
        title.innerHTML=title.innerHTML.slice(0,-1)
        console.log(title.innerHTML);
        
    }
    li.forEach(element => {
        if (element.id.toUpperCase() === event.key.toUpperCase()) {
            console.log(element);
            element.classList.add("hit")
            element.addEventListener("animationend",()=>{
                element.classList.remove("hit")
            })
        }
    });
})