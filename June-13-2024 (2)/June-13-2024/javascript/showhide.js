$(document).ready(function(){

    $('#btn1').click(function(){
        $('#one').show(2000);
    })

    $('#btn2').click(function(){
        $('#one').hide(2000);
    })

    $('#btn3').click(function(){
        $('#one').toggle(2000);
    })

})