const screen = document.querySelector(".calculator-screen");

function prees(value) {
  screen.value += value;
}

function clearedisplay() {
  screen.value = "";
}

function calculate() {
  try {
    screen.value = eval(screen.value);
  } catch (error) {
    screen.value = "Eroor";
  }
}
