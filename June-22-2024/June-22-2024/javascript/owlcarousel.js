$(document).ready(function(){

    $('.owl-carousel').owlCarousel({
        loop:true,
        margin:10,
        nav:true,
        responsive:{
            0:{
                items:1
            },
            992:{
                items:3
            },
            1600:{
                items:5
            }
        }
    })

})

