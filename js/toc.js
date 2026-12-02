/**
 * Table of contents: builds a list of links to the page sections.
 *
 * Each `section` element gets an id slugified from the text of its `sectionItem`
 * (usually a heading), and a "#" permalink is appended to that heading.
 *
 * Usage: toc("#toc", { section: ".js-table-of-contents", sectionItem: ".js-table-of-contents-item" });
 */
function toc(container, options = {}) {
    const settings = {
        section: ".js-table-of-contents",
        sectionItem: ".js-table-of-contents-item",
        ...options,
    };

    // accept a CSS selector or an element
    const target = typeof container === "string" ? document.querySelector(container) : container;

    const slugify = (text) =>
        text
            .toString()
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^\w-]+/g, "")
            .replace(/--+/g, "-")
            .replace(/^-+/, "")
            .replace(/-+$/, "");

    const list = document.createElement("ul");

    document.querySelectorAll(settings.section).forEach((section) => {
        const item = section.querySelector(settings.sectionItem);
        if (!item) {
            return;
        }

        const text = item.textContent;
        const id = slugify(text);
        section.id = id;

        const anchor = document.createElement("a");
        anchor.href = `#${id}`;
        anchor.textContent = "#";
        anchor.style.margin = "0 10px";
        item.append(anchor);

        const link = document.createElement("a");
        link.href = `#${id}`;
        link.textContent = text;

        const li = document.createElement("li");
        li.append(link);
        list.append(li);
    });

    target.replaceChildren(list);

    return target;
}
