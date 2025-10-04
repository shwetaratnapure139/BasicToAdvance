$(document).ready(function(){
    $('#btn1').click(function(){
        $('#parent').text('This is the example of text()')
    })

    $('#btn2').click(function(){
        $('#parent').html('<h3>This is the example of html()</h3>')
    })

    $('#btn3').click(function(){
        $('#parent').attr('class','two')
    })
})