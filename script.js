const textElement = document.getElementById("typing-text");
// Aqui você pode adicionar mais habilidades que desejar
const skills = ["HTML5", "CSS3", "JavaScript", "Sistemas para Internet"];
let index = 0;

function updateText() {
    textElement.style.opacity = 0; // Efeito de sumir suave
    
    setTimeout(() => {
        textElement.innerText = skills[index];
        textElement.style.opacity = 1; // Efeito de aparecer suave
        index = (index + 1) % skills.length;
    }, 500);
}

// Estilo para a transição suave
textElement.style.transition = "opacity 0.5s ease";

// Muda a cada 3 segundos
setIn