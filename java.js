// Mostrar/Ocultar ingredientes
const toggleIngredientsBtn = document.getElementById("toggleIngredients");
const ingredientsList = document.getElementById("ingredientsList");

toggleIngredientsBtn.addEventListener("click", () => {
    if (ingredientsList.style.display === "none") {
        ingredientsList.style.display = "block";
    } else {
        ingredientsList.style.display = "none";
    }
});

// Mostrar/Ocultar instruções
const toggleInstructionsBtn = document.getElementById("toggleInstructions");
const instructionsList = document.getElementById("instructionsList");

toggleInstructionsBtn.addEventListener("click", () => {
    if (instructionsList.style.display === "none") {
        instructionsList.style.display = "block";
    } else {
        instructionsList.style.display = "none";
    }
});

// Inicialmente ocultar listas
ingredientsList.style.display = "none";
instructionsList.style.display = "none";