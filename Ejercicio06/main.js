async function cargarNombres() {
    try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();
        users.forEach(u =>{
                console.log(u.name);
            });
    } catch (error) {
        console.error("Error:", error);
    }
}

cargarNombres();


