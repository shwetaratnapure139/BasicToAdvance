$(document).ready(function(){

    // $('#btn1').click(function(){
    //     $('#div1').hide(2000);
    //     $('#para1').css('backgroundColor','blueviolet')
    // })

    $('#btn1').click(function(){

        $('#div1').hide(2000,function(){
            $('#para1').css('backgroundColor','blueviolet')
        })

    })

})