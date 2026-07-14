const KM_TO_MI = 0.621371;
const MI_TO_KM = 1.60934;

const form = document.getElementById("converter-form");
const valueInput = document.getElementById("value");
const resultEl = document.getElementById("result");

function convert(value, direction) {
  if (direction === "km-to-mi") {
    return {
      input: value,
      inputUnit: "km",
      output: value * KM_TO_MI,
      outputUnit: "mi",
    };
  }

  return {
    input: value,
    inputUnit: "mi",
    output: value * MI_TO_KM,
    outputUnit: "km",
  };
}

function formatNumber(num) {
  return Number(num.toFixed(4)).toString();
}

function showResult(message, type) {
  resultEl.className = `result ${type}`;
  resultEl.innerHTML = message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const rawValue = valueInput.value.trim();
  const value = Number(rawValue);
  const direction = form.direction.value;

  if (rawValue === "" || Number.isNaN(value)) {
    showResult("Please enter a valid number.", "error");
    return;
  }

  if (value < 0) {
    showResult("Please enter a non-negative number.", "error");
    return;
  }

  const { input, inputUnit, output, outputUnit } = convert(value, direction);

  showResult(
    `${formatNumber(input)} ${inputUnit} =<span class="value">${formatNumber(output)} ${outputUnit}</span>`,
    "success"
  );
});
