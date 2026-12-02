/**
 * Theme switch: toggles the `dark` class on <html>.
 *
 * Adds a "Toggle theme" button to `container`.
 *
 * Usage: theme("#theme");
 */
function theme(container) {
    // accept a CSS selector or an element
    const target = typeof container === "string" ? document.querySelector(container) : container;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "look-button -small";
    button.innerHTML = '<i aria-hidden="true" class="fa-solid fa-circle-half-stroke"></i>Toggle theme';
    button.addEventListener("click", () => {
        document.documentElement.classList.toggle("dark");
    });

    target.append(button);
}
