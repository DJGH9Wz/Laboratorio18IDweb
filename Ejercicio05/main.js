function cargarNombres() {    
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(users => {
            users.forEach(u =>{
                console.log(u.name);
            });
        })
        .catch(error => {
            console.error("Error:", error);
        });
}

cargarNombres();


