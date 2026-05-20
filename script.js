const hamburger = document.querySelector(".hamburger")
const navLinks = document.querySelector(".nav-links")

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active")
})

const links = navLinks.querySelectorAll("a")

links.forEach((link) => {
    link.addEventListener("click", ()=>{
        navLinks.classList.remove("active")
    })
})


document.addEventListener("click", (e)=> {
    const clickedItem = e.target
    if(!hamburger.contains(clickedItem) && !navLinks.contains(clickedItem)) {
        navLinks.classList.remove("active")
    }
})