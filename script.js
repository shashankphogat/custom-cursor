let img =document.querySelector("img");

document.body.addEventListener("mousemove",function(dets){
    img.style.left=dets.x+"px";
    img.style.top=dets.y+"px";
}
)