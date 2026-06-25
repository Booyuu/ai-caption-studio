const product = document.querySelector("#product");
const audience = document.querySelector("#audience");
const tone = document.querySelector("#tone");
const features = document.querySelector("#features");
const output = document.querySelector("#output");

function splitFeatures(text) {
  return text
    .split(",")
    .map(item => item.trim())
    .filter(Boolean);
}

function generateCaptions() {
  const productName = product.value.trim() || "This product";
  const target = audience.value.trim() || "modern teams";
  const selectedTone = tone.value;
  const featureList = splitFeatures(features.value);

  const hooks = [
    `Most ${target} do not need more content. They need a better content system.`,
    `${productName} turns messy marketing ideas into repeatable campaign assets.`,
    `The fastest teams are not guessing. They are building workflows around ${featureList[0] || "clear execution"}.`
  ];

  const script = [
    "0-3s: Show the pain point quickly.",
    `3-8s: Introduce ${productName} as the operating layer.`,
    `8-18s: Demonstrate ${featureList.join(" + ") || "the main workflow"}.`,
    "18-25s: Show outcome: faster production, clearer positioning, better handoff.",
    "25-30s: End with one direct call to action."
  ];

  output.textContent = [
    `Tone: ${selectedTone}`,
    "",
    "Hooks:",
    ...hooks.map((hook, index) => `${index + 1}. ${hook}`),
    "",
    "Script structure:",
    ...script.map(line => `- ${line}`)
  ].join("\n");
}

document.querySelector("#generate").addEventListener("click", generateCaptions);
