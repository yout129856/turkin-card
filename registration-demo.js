const caseDemos = document.querySelectorAll("[data-registration-demo], [data-case-demo]");

for (const demo of caseDemos) {
  const controls = demo.querySelector(".demo-controls");
  const status = demo.querySelector("[data-demo-status]");
  const explanation = demo.querySelector("[data-demo-explanation]");
  const views = demo.querySelectorAll("[data-demo-view]");
  const menu = demo.querySelector("[data-demo-menu]");
  const stateAttribute = demo.hasAttribute("data-registration-demo")
    ? "registrationState"
    : "demoState";

  function showState(choice) {
    const state = choice.value;
    demo.dataset[stateAttribute] = state;
    if (menu) {
      menu.open = false;
    }
    for (const view of views) {
      view.hidden = view.dataset.demoView !== state;
    }
    status.textContent = choice.dataset.status;
    explanation.textContent = choice.dataset.explanation;
  }

  showState(controls.querySelector("input:checked"));
  controls.addEventListener("change", event => showState(event.target));
  controls.hidden = false;
}
