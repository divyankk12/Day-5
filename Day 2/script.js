let inp = document.querySelector("input")
let btn = document.querySelector("button")

btn.addEventListener("click" , ()=>{
if(inp.getAttribute("type") == "password") {
    inp.setAttribute("type" , "text")
    btn.textContent = "Hide"
} 

   else {
    
        inp.setAttribute("type" , "password")
        btn.textContent = "show"
    }    
}
)