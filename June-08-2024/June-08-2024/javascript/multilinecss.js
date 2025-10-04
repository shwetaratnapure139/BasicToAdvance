$(document).ready(function(){

    $('#btn1').click(function(){
        $('#head1').css('color','blue');        //Single line CSS
    })


    $('#btn2').click(function(){
        $('#head2').css({                       //Multiline CSS
            'color':'red',
            'background-color':'yellow'
        })
    })

})


