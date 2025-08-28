let amigos = [];

function agregarAmigo() {
    const nombreInput = document.getElementById('amigo');
    const nombre = nombreInput.value.trim();

     // Validar entrada vacía
     if (nombre === '') {
                alert('Por favor, ingresa un nombre válido');
                return;
    }

    // Agregar amigo a la lista
    amigos.push(nombre);
    nombreInput.value = '';
            
    // Actualizar la visualización
    mostrarListaAmigos();

    // Limpiar resultado anterior
    document.getElementById('resultado').innerHTML = '';
}

function mostrarListaAmigos() {
            const listaContainer = document.getElementById('listaAmigos');
            listaContainer.innerHTML = '';
            
            amigos.forEach((amigo) => {
                const li = document.createElement('li');
                li.textContent = amigo;
                listaContainer.appendChild(li);
            });
        }
function sortearAmigo() {
            if (amigos.length === 0) {
        alert('No hay amigos en la lista para sortear');
        return;
            }
            
            // Generar índice aleatorio
            const indiceAleatorio = Math.floor(Math.random() * amigos.length);
            const amigoGanador = amigos[indiceAleatorio];
            
            // Mostrar resultado
            const resultadoContainer = document.getElementById('resultado');
            resultadoContainer.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoGanador}</strong></li>`;
        }
