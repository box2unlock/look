/**
 * Horizontal grid overlay for checking vertical rhythm.
 *
 * Adds a "Toggle horizontal grid" button to `container`. Clicking it shows or
 * hides a line every `height` px across the whole page.
 *
 * Usage: grid("#grid", { color: "#ccc", height: 24 });
 */
function grid(container, options = {}) {
    const settings = {
        color: "#ccc",
        height: 24,
        appendTo: document.body,
        ...options,
    };

    // accept a CSS selector or an element
    const resolve = (target) => (typeof target === "string" ? document.querySelector(target) : target);

    function init() {
        const { color, height } = settings;

        const grid = document.createElement("div");
        Object.assign(grid.style, {
            display: "none",
            position: "absolute",
            zIndex: "9998",
            top: "0",
            left: "0",
            width: "100%",
            pointerEvents: "none", // let clicks through to the page
            // a 1px line at the bottom of every row
            background: `repeating-linear-gradient(to bottom, transparent 0 ${height - 1}px, ${color} ${height - 1}px ${height}px)`,
        });

        const button = document.createElement("button");
        button.type = "button";
        button.className = "look-button -small";
        button.innerHTML = '<i aria-hidden="true" class="fa-solid fa-grip-lines"></i>Toggle horizontal grid';
        button.addEventListener("click", () => {
            const show = grid.style.display === "none";
            if (show) {
                // measure on every show: the page may have grown since load
                grid.style.height = `${document.documentElement.scrollHeight}px`;
            }
            grid.style.display = show ? "block" : "none";
        });

        resolve(container).append(button);
        resolve(settings.appendTo).append(grid);
    }

    // wait for images and fonts, so the page height is final
    if (document.readyState === "complete") {
        init();
    } else {
        window.addEventListener("load", init, { once: true });
    }
}
