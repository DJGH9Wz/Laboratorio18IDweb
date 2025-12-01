const boton = document.getElementById('btn1');
const titulo = document.createElement('h2');

titulo.textContent = 'Datos de Usuario 4';
const nombre = document.createElement('p');
const email = document.createElement('p');
const ciudad = document.createElement('p');

async function cargarUsuario() {
    try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/4");
    const data = await response.json();
        nombre.textContent = `Nombre: ${data.name}`;
        email.textContent = `Email: ${data.email}`;
        ciudad.textContent = `Ciudad: ${data.address.city}`;
    } catch (error) {
        console.error("Error:", error);
    }
}

boton.addEventListener('click', () =>{  
    cargarUsuario();        
    document.body.appendChild(titulo);
    document.body.appendChild(nombre);
    document.body.appendChild(email);        
    document.body.appendChild(ciudad);  
});




