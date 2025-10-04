$(document).ready(function(){

    $('#btn1').click(function(){

        $.ajax({
            method: 'GET',
            url: 'https://planets-info-by-newbapi.p.rapidapi.com/api/v1/planets/',
            headers: {
                'x-rapidapi-key': '808654feaamsh6052aaed5745655p1fe261jsne74a996986f7',
                'x-rapidapi-host': 'planets-info-by-newbapi.p.rapidapi.com'
            },


            success:function(data){
                console.log(data);

                for(let i=0;i<data.length;i++){

                    $('#parent').append(`<h2>${data[i].name}</h2><p>${data[i].description}</p><img src="${data[i].imgSrc.img}" width="250px" height="250px"><hr/>`)
                }
            }
        })

    })

})