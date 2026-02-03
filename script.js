//DOM select

const generator_btn = document.querySelector(".generator-btn");
const color = document.querySelectorAll(".color");
const hex_value = document.querySelectorAll(".hex-color");
const paltte_container = document.querySelector(".boxes-colors");



generator_btn.addEventListener("click",generatorColor);

paltte_container.addEventListener("click", function(e){
    if(e.target.classList.contains("copy-btn")){
        const hexColor = e.target.previousElementSibling.textContent;
        navigator.clipboard.writeText(hexColor).then(()=>showSuccess(e.target));

    }
    if(e.target.classList.contains("color")){
        const colorinfo = e.target.nextElementSibling;
        const hexColorcode = colorinfo.querySelector(".hex-color").textContent;
        const copybtn = colorinfo.querySelector(".copy-btn")
        navigator.clipboard.writeText(hexColorcode).then(()=>showSuccess(copybtn));
        
    }
});



function generatorColor(){
   
    let colors = [];
    for(let i = 0; i < 5; i++){
        colors.push(newColor());
    }
    updateColor(colors);
}

function newColor(){
    let letter = "0123456789ABCDEF";
    let Ncolor = "#";
    for(let i = 0; i < 6; i++){
        Ncolor += letter[Math.floor(Math.random()*16)];
    }
    
    return Ncolor;
}

function updateColor(colors){
    hex_value.forEach((value,index)=>{
        value.textContent = colors[index];
        color[index].style.backgroundColor = colors[index];
    })
}


function showSuccess(event){
    event.classList.remove("fas","fa-copy");
    event.classList.add("fas","fa-check");


    event.style.color = "lightgreen";
    setTimeout(()=>{
        event.classList.remove("fas","fa-check");
        event.classList.add("fas","fa-copy");
         event.style.color = "";
    },1000)
   

}



