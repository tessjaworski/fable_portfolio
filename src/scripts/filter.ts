/**
 * Skills-as-filter cross-highlighting.
 *
 * Clicking a skill chip pins a selection: matching [data-filterable] cards
 * (in Experience and Projects) stay full-opacity with an accent cue, the
 * rest dim. Single-select — clicking the pinned chip again, or Escape,
 * clears it. On hover-capable devices, hovering a chip previews the same
 * highlight without disturbing the pinned selection.
 *
 * The Skills section sits below the cards it cross-highlights, so the
 * highlight itself is invisible until you scroll up — filter-preview names
 * the matches right next to the chip instead of relying on that highlight.
 */

const chips = document.querySelectorAll<HTMLButtonElement>(".skill-chip");
const cards = document.querySelectorAll<HTMLElement>("[data-filterable]");
const status = document.getElementById("filter-status");
const preview = document.getElementById("filter-preview");

const hoverCapable = window.matchMedia("(hover: hover)").matches;

let selected: string | null = null;

function skillsOf(card: HTMLElement): string[] {
  return (card.dataset.skills ?? "").split(" ").filter(Boolean);
}

function nameOf(card: HTMLElement): string {
  return card.querySelector("h3")?.textContent?.trim() ?? "";
}

function matchesFor(id: string): HTMLElement[] {
  return Array.from(cards).filter((c) => skillsOf(c).includes(id));
}

function highlight(id: string | null) {
  if (!id) {
    cards.forEach((c) => c.classList.remove("filter-hit", "filter-miss"));
    if (preview) preview.textContent = "";
    return;
  }

  const matches = matchesFor(id);
  if (matches.length === 0) {
    cards.forEach((c) => c.classList.remove("filter-hit", "filter-miss"));
    if (preview) preview.textContent = "Not used here yet — ask me about it.";
    return;
  }

  cards.forEach((c) => {
    const hit = matches.includes(c);
    c.classList.toggle("filter-hit", hit);
    c.classList.toggle("filter-miss", !hit);
  });

  if (preview) preview.textContent = `→ ${matches.map(nameOf).join(" · ")}`;
}

function announce(id: string | null, label: string) {
  if (!status) return;
  if (!id) {
    status.textContent = "Filter cleared";
    return;
  }
  const count = Array.from(cards).filter((c) => skillsOf(c).includes(id)).length;
  if (count === 0) {
    status.textContent = `No items for ${label}`;
    return;
  }
  status.textContent = `Showing ${count} place${count === 1 ? "" : "s"} I've used ${label}`;
}

function select(chip: HTMLButtonElement) {
  const id = chip.dataset.skill ?? null;
  selected = selected === id ? null : id;
  chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.skill === selected)));
  highlight(selected);
  announce(selected, chip.textContent?.trim() ?? "");
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => select(chip));

  if (hoverCapable) {
    chip.addEventListener("mouseenter", () => highlight(chip.dataset.skill ?? null));
    chip.addEventListener("mouseleave", () => highlight(selected));
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || !selected) return;
  selected = null;
  chips.forEach((c) => c.setAttribute("aria-pressed", "false"));
  highlight(null);
  announce(null, "");
});
