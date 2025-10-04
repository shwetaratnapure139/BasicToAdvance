$(document).ready(function(){

    $('#btn1').click(function(){
        $('#one').slideUp(2000);
    })

    $('#btn2').click(function(){
        $('#one').slideDown(2000);
    })

    $('#btn3').click(function(){
        $('#one').slideToggle(2000);
    })
})