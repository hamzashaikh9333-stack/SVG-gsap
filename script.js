let path = `M 20 100 Q 750 100 1500 100`
let finalPath = `M 20 100 Q 750 100 1500 100`

let string = document.querySelector("#string")

string.addEventListener("mousemove", function(dets){
    path = `M 20 100 Q ${dets.clientX} ${dets.clientY} 1500 100`

    gsap.to("svg path",{
        attr: {d: path},
        duration: 0.5,
    })
})
string.addEventListener("mouseleave", function(){
    
    gsap.to("svg path",{
        attr: {d: finalPath},
        duration: 0.6,
        ease: "elastic.out(1,0.2)",
    })
})