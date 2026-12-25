// "Call the engineer" repairs the picture, and pressing it again brings the problem back.
// Without this script the button stays hidden, and everything there is to read still shows.
for (const look of document.querySelectorAll<HTMLElement>(".look")) {
  const button = look.querySelector<HTMLButtonElement>(".call");
  const picture = look.querySelector<HTMLElement>(".pic");
  const stamp = look.querySelector<HTMLElement>(".stamp");
  if (!button || !picture || !stamp) continue;

  button.hidden = false;
  button.addEventListener("click", () => {
    const fixed = look.classList.toggle("sorted");
    button.textContent = fixed ? "Show the problem again" : "Call the engineer";
    picture.setAttribute(
      "aria-label",
      (fixed ? picture.dataset.after : picture.dataset.before) ?? "",
    );
    stamp.hidden = !fixed;
  });
}
