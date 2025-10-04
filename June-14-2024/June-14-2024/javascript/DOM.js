$(document).ready(function(){

    $('#btn1').click(function(){
        $('#parent').append('<p>Example of append()</p>')
    })

    $('#btn2').click(function(){
        $('#parent').prepend('<p>Example of prepend()</p>')
    })

    $('#btn3').click(function(){
        $('#head4').before('<p>Example of before()</p>')
    })

    $('#btn4').click(function(){
        $('#head4').after('<p>Example of after()</p>')
    })
})