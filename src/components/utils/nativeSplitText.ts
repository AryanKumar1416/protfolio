export class NativeSplitText {
  element: HTMLElement;
  chars: HTMLElement[] = [];
  words: HTMLElement[] = [];
  lines: HTMLElement[] = [];
  originalHTML: string;

  constructor(
    target: HTMLElement | string | (HTMLElement | string)[],
    options?: { type?: string; linesClass?: string }
  ) {
    let elements: HTMLElement[] = [];
    if (typeof target === "string") {
      elements = Array.from(document.querySelectorAll(target)) as HTMLElement[];
    } else if (Array.isArray(target)) {
      target.forEach((t) => {
        if (typeof t === "string") {
          elements.push(...(Array.from(document.querySelectorAll(t)) as HTMLElement[]));
        } else if (t instanceof HTMLElement) {
          elements.push(t);
        }
      });
    } else if (target instanceof HTMLElement) {
      elements = [target];
    }

    const linesClass = options?.linesClass || "split-line";

    this.element = elements[0];
    this.originalHTML = elements.map((e) => e.innerHTML).join("");

    elements.forEach((elem) => {
      const text = elem.innerText || elem.textContent || "";
      elem.innerHTML = "";

      const words = text.split(" ");
      words.forEach((wordText, wordIdx) => {
        const wordSpan = document.createElement("span");
        wordSpan.className = `split-word ${linesClass}`;
        wordSpan.style.display = "inline-block";
        wordSpan.style.whiteSpace = "nowrap";

        const chars = wordText.split("");
        chars.forEach((charText) => {
          const charSpan = document.createElement("span");
          charSpan.className = "split-char";
          charSpan.style.display = "inline-block";
          charSpan.textContent = charText;
          wordSpan.appendChild(charSpan);
          this.chars.push(charSpan);
        });

        elem.appendChild(wordSpan);
        this.words.push(wordSpan);

        if (wordIdx < words.length - 1) {
          const space = document.createTextNode(" ");
          elem.appendChild(space);
        }
      });
    });
  }

  revert() {
    if (this.element && this.originalHTML) {
      this.element.innerHTML = this.originalHTML;
    }
  }
}
