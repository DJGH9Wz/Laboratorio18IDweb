const etiquetas = /<\/?([a-z]|[A-Z]|\d)+>/g;
console.log("<h1>Hola</h1>".replace(etiquetas, ""));
