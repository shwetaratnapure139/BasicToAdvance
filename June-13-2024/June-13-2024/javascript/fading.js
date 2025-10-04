$(document).ready(function(){

    $('#btn1').click(function(){
        $('#one').fadeIn(2000)
    })

    $('#btn2').click(function(){
        $('#one').fadeOut(2000)
    })

    $('#btn3').click(function(){
        $('#one').fadeToggle(2000)
    })

})