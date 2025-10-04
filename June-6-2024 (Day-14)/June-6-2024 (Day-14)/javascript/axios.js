function addData(){

    let options ={
        method:'get',
        url: 'https://jsonplaceholder.typicode.com/posts'
    };

    axios(options).then(function(response){
            // console.log(response.data);

            const items = response.data;
            let table_body = document.getElementById('parent');

            items.map((x)=>{

                let table_row = document.createElement('tr');

                let col1 = document.createElement('td');
                let col2 = document.createElement('td');
                let col3 = document.createElement('td');
                let col4 = document.createElement('td');

                col1.innerText=x.userId;
                col2.innerText=x.id;
                col3.innerText=x.title;
                col4.innerText=x.body;

                table_row.appendChild(col1);
                table_row.appendChild(col2);
                table_row.appendChild(col3);
                table_row.appendChild(col4);

                table_body.appendChild(table_row);
            })
    })

}