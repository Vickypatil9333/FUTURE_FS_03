const text="Welcome to Urban Cafe";
let i=0;
function type(){
if(i<text.length){
document.getElementById("typing").innerHTML+=text.charAt(i);
i++;
setTimeout(type,50);
}
}
type();

function toggleTheme(){
document.body.classList.toggle("light");
}

const observer=new IntersectionObserver(entries=>{
entries.forEach(e=>{
if(e.isIntersecting){e.target.classList.add("visible");}
});
});

document.querySelectorAll(".fade").forEach(el=>observer.observe(el));
