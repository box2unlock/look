/**
 * Code samples: shows the markup of each sample on demand.
 *
 * Adds a "Toggle code" button and a hidden block with the source after every
 * element matching `target`.
 *
 * Usage: code(".js-code-sample", { tabSize: 4 });
 */
function code(target, options = {}) {
    const settings = {
        tabSize: 4,
        ...options,
    };

    // accept a CSS selector or an element
    const samples = typeof target === "string" ? document.querySelectorAll(target) : [target];

    // Markup read back from the DOM carries the indentation of its place in the
    // document, so it has to be dedented before it reads like source code.
    function formatCode(html) {
        const lines = html
            .replace(/\r\n?/g, "\n")
            .split("\n")
            .map((line) =>
                line
                    .replace(/^[ \t]+/, (indent) => indent.replaceAll("\t", " ".repeat(settings.tabSize)))
                    .replace(/[ \t]+$/, ""),
            );

        while (lines.length && lines[0] === "") {
            lines.shift();
        }
        while (lines.length && lines[lines.length - 1] === "") {
            lines.pop();
        }

        // The first line may start right after the opening tag, with no
        // indentation of its own to compare against the ones below it.
        const indents = lines
            .slice(1)
            .filter((line) => line !== "")
            .map((line) => line.match(/^ */)[0].length);
        const offset = indents.length ? Math.min(...indents) : 0;

        return lines.map((line, i) => (i === 0 ? line.trimStart() : line.slice(offset))).join("\n");
    }

    samples.forEach((sample) => {
        const pre = document.createElement("pre");
        pre.hidden = true;
        pre.textContent = formatCode(sample.innerHTML);

        const button = document.createElement("button");
        button.type = "button";
        button.className = "look-button -small";
        button.innerHTML = '<i aria-hidden="true" class="fa-regular fa-file-code"></i>Toggle code';
        button.setAttribute("aria-expanded", "false");
        button.addEventListener("click", () => {
            pre.hidden = !pre.hidden;
            button.setAttribute("aria-expanded", String(!pre.hidden));
        });

        const p = document.createElement("p");
        p.style.marginBottom = "var(--look-spacer)";
        p.append(button);

        // next to the sample, not inside it, so its layout stays untouched
        sample.after(p, pre);
    });
}
