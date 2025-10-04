function myfunction(){
    let age=document.getElementById('input1').value;
    if(age<18){
        console.error("Check your age!!");
    }
    else{
        let var1 = document.getElementById('form');
        var1.submit();
    }

    event.preventDefault();
}