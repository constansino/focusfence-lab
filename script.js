const form = document.getElementById("fenceForm");
const sampleBtn = document.getElementById("sampleBtn");
const copyWalletBtn = document.getElementById("copyWallet");
const walletAddress = document.getElementById("walletAddress").textContent.trim();

const outputs = {
  lane: document.getElementById("lane"),
  outside: document.getElementById("outside"),
  riskNote: document.getElementById("riskNote"),
  message: document.getElementById("message"),
};

const sampleData = {
  project: "Campaign launch sprint",
  goal: "Ship the launch-critical assets by Friday",
  tasks: [
    "Finalize landing page hero",
    "Approve ad copy",
    "Resize social images",
    "Clean reporting labels",
    "Polish internal notes",
  ].join("\n"),
  focusRule: "Anything directly tied to launch traffic and conversion",
  constraint: "Only one review window remains before launch",
  risk: "Launch slips and too many low-value tasks dilute quality",
};

function toItems(raw) {
  return raw
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildFence(values) {
  const items = toItems(values.tasks);
  const inside = items.slice(0, 3);
  const outside = items.slice(3);

  outputs.lane.textContent = [
    `Focus rule: ${values.focusRule || "No focus rule entered yet."}`,
    inside.length > 0
      ? inside.map((item, index) => `${index + 1}. ${item}`).join("\n")
      : "1. Add tasks to generate the protected focus lane.",
  ].join("\n");

  outputs.outside.textContent =
    outside.length > 0
      ? outside.map((item) => `- ${item}`).join("\n")
      : "- No work is outside the fence yet.";

  outputs.riskNote.textContent = [
    `Project: ${values.project || "No project entered yet."}`,
    `Current goal: ${values.goal || "No goal entered yet."}`,
    `Constraint: ${values.constraint || "No constraint entered yet."}`,
    `If focus breaks, ${values.risk || "delivery quality will drop"}.`,
  ].join("\n");

  outputs.message.textContent = [
    `For ${values.project || "this project"}, I am drawing a clear focus fence around the work that most directly supports ${values.goal || "the current goal"}.`,
    ``,
    `Inside the fence: ${inside.join(", ") || "no inside-fence tasks yet"}.`,
    `Outside the fence for now: ${outside.join(", ") || "nothing parked yet"}.`,
    ``,
    `Given ${values.constraint || "current constraints"}, this is the cleanest path to protect momentum and avoid ${values.risk || "avoidable delivery drift"}.`,
  ].join("\n");
}

function readForm() {
  const data = new FormData(form);
  return {
    project: String(data.get("project") || "").trim(),
    goal: String(data.get("goal") || "").trim(),
    tasks: String(data.get("tasks") || "").trim(),
    focusRule: String(data.get("focusRule") || "").trim(),
    constraint: String(data.get("constraint") || "").trim(),
    risk: String(data.get("risk") || "").trim(),
  };
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = original;
    }, 1200);
  } catch {
    button.textContent = "Copy failed";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  buildFence(readForm());
});

sampleBtn.addEventListener("click", () => {
  Object.entries(sampleData).forEach(([key, value]) => {
    const field = document.getElementById(key);
    if (field) {
      field.value = value;
    }
  });
  buildFence(sampleData);
});

copyWalletBtn.addEventListener("click", () => {
  copyText(walletAddress, copyWalletBtn);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-copy");
    const block = outputs[key];
    if (block) {
      copyText(block.textContent, button);
    }
  });
});

buildFence(sampleData);
