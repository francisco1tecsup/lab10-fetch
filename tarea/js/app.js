const url = "https://jsonplaceholder.typicode.com/posts?userId=1";

async function mostrarPosts() {
  const lista = document.querySelector("#posts");
  try {
    // 1. Haz el fetch a la URL de las publicaciones del usuario 1
    console.log("1. Haz el fetch a la URL de las publicaciones del usuario 1");
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Error HTTP: ${res.status}`)
    console.log("HTTP Ok");
    // 2. Convierte la respuesta a JSON
    console.log("2. Convierte la respuesta a JSON");
    const datos = await res.json();
    if (datos.length == 0) throw new Error(`Error datos: ${datos.length}`)
    console.log("Json Ok");
    // 3. Muestra los títulos en la lista con map, join e innerHTML
    console.log("3. Muestra los títulos en la lista con map, join e innerHTML");
    console.log("Publicaciones: ", datos.length);
    lista.innerHTML = datos
    .map(p => `<li>${p.title}</li>`)
    .join("");
    console.log("innerHTML Ok");
  }
  catch (error) {
    // 4. Muestra el mensaje "No se pudo cargar la información"
    lista.innerHTML = "<li>No se pudo cargar la información</li>";
    console.log("Ocurrió un error:", error.message);
  }
}

mostrarPosts();
