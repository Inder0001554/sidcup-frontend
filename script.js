var crsr = document.querySelector("#cursor")
var blr = document.querySelector("#cursor-blur")

document.addEventListener("mousemove", function(dets){
        crsr.style.left = dets.x + "px"
        crsr.style.top = dets.y + "px"
        blr.style.left = dets.x - 150 + "px"
        blr.style.top = dets.y - 150 + "px"
})



gsap.to("#nav", {
    backgroundColor: "black", 
   height:"110px",
    duration: 0.5,
    scrollTrigger: {
        trigger:"#nav",
        scroller:"body",
        // markers: true,
        start:"top -10%",
        end:"top -11%",
        scrub: 1,
    }
})
gsap.to("#main", {
    backgroundColor:"#000",
    scrollTrigger: {
        trigger:"#main",
        scroller:"body",
        // markers: true,
        start:"top -25%",
        end:"top -70%",
        scrub: 2,
    }
})
var h4all = document.querySelectorAll("#nav h4")
h4all.forEach(function(elem){
    elem.addEventListener("mouseenter", function(){
        crsr.style.scale = 2
        crsr.style.border = "1px solid white"
        crsr.style.backgroundColor = "transparent"
    })
    elem.addEventListener("mouseleave", function(){
        crsr.style.scale = 1
        crsr.style.border = "0px solidrgb(245, 245, 245)"
        crsr.style.backgroundColor = "#95C11E"
    })
})

gsap.from("#about-us img, #about-us-in", {
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.4,
    scrollTrigger: {
        trigger: "#about-us",
        scroller: "body",
        // markers: true,
        start: "top 60%",
        end: "top 58%",
        scrub: 3,
    }
})
// gsap.from(".card", {
//     scale: 0.8,
//     opacity: 0,
//     duration: 1,
//     stagger: 0.1,
//     scrollTrigger: {
//         trigger: ".card",
//         scroller: "body",
//         markers: true,
//         start: "top 70%",
//         end: "top 65%",
//         scrub: 2,
//     }
// })
// gsap.from("#coln1",{
//     y: -70,
//     x: -70,
//     scrollTrigger: {
//         trigger: "#coln1",
//         scroller: "body",
//         markers: true,
//         start: "top 50%",
//         end: "top 45%",
//         scrub: 4,
//     }
// })
// gsap.from("#coln2", {
//     y: 70,
//     x: 70,
//     scrollTrigger: {
//         trigger: "#coln2",
//         scroller: "body",
//         markers: true,
//         start: "top 50%",
//         end: "top 45%",
//         scrub: 4,
//     }
// })
gsap.from("#page4 h1", {
    y: 50,
    scrollTrigger:{
        trigger: "#page4 h1",
        scroller: "body",
        // markers: true,
        start: "top 80%",
        end: "top 70%",
        scrub: 4,
    }
})
