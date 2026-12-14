const generateButton = document.querySelector("#generateButton");
const resetButton = document.querySelector("#resetButton");
const ingredientsList = document.querySelector("#ingredientsList");
const spellArea = document.querySelector("#spellArea");

const DEFAULT_MESSAGE = spellArea.textContent.trim();
const DEFAULT_BACKGROUND_COLOR = spellArea.style.backgroundColor || "";

let countdownId = null;

const getIngredientItems = () => [...ingredientsList.querySelectorAll("li")];

const getRandomIngredient = () => {
  const items = getIngredientItems();
  if (items.length === 0) {
    return "Mystery Spark";
  }

  const randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex].textContent.trim();
};

const getRandomColor = () => {
  const randomHex = Math.floor(Math.random() * 16777216)
    .toString(16)
    .padStart(6, "0");
  return `#${randomHex}`;
};

const stopCountdown = () => {
  if (countdownId !== null) {
    clearInterval(countdownId);
    countdownId = null;
  }
};

const handleGenerateSpell = () => {
  stopCountdown();

  let countdown = 3;
  generateButton.disabled = true;
  spellArea.textContent = `Brewing spell in ${countdown}...`;

  countdownId = setInterval(() => {
    countdown -= 1;

    if (countdown > 0) {
      spellArea.textContent = `Brewing spell in ${countdown}...`;
      return;
    }

    stopCountdown();
    const ingredient = getRandomIngredient();
    spellArea.textContent = `Spell Cast: Potion of ${ingredient}!`;
    spellArea.style.backgroundColor = getRandomColor();
    generateButton.disabled = false;
  }, 1000);
};

const handleResetSpell = () => {
  stopCountdown();
  generateButton.disabled = false;
  spellArea.textContent = DEFAULT_MESSAGE;
  spellArea.style.backgroundColor = DEFAULT_BACKGROUND_COLOR;
};

generateButton.addEventListener("click", handleGenerateSpell);
resetButton.addEventListener("click", handleResetSpell);