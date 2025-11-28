async function cargarUsuario() {
    try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/10");
    const data = await response.json();
        console.log(`Nombre: ${data.name}`);
        console.log(`Usuario: ${data.username}`);
        console.log(`Email: ${data.email}`);
    } catch (error) {
        console.error("Error:", error);
    }
}

cargarUsuario();


