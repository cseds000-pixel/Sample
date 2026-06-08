const colorInput = document.getElementById("color-input");
const mainCont = document.getElementById("main-cont");
const themeCont = document.getElementById("theme-cont");

colorInput.addEventListener("keydown", (e) => {
    const key = e.key;
    const colorValue = colorInput.value;
    if(key.toLowerCase() === "enter"){
        mainCont.style.backgroundColor = colorValue;
    }
})