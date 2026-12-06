/*
 * The step-by-step solution is built as HTML and placed in #result-div;
 * errors go to #warnings-div.
 */

/* ---------- OUTPUT ---------- */
let out = "";
const log = (html = "") => { out += html + "\n"; };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* Building blocks for the solution */
const heading = (text, extraHtml = "") => log(`<h2>${esc(text)}${extraHtml}</h2>`);
const para = (html) => log(`<p>${html}</p>`);
const note = (html) => log(`<p class="note">${html}</p>`);
const answer = (html) => log(`<h3>${html}</h3>`);
const tag = (kind, text) => ` <span class="tag tag-${kind}">${esc(text)}</span>`;

/* A bit string, optionally with one bit highlighted */
function bits(str, highlightIndex = -1, highlightClass = "hl") {
    if (highlightIndex < 0) return `<span class="bits">${str}</span>`;
    return `<span class="bits">${str.slice(0, highlightIndex)}` +
        `<span class="${highlightClass}">${str[highlightIndex]}</span>` +
        `${str.slice(highlightIndex + 1)}</span>`;
}

/* AQ with the A part and the Q part colored differently */
function aqBits(aq, a_size, highlightLast = false) {
    const a = aq.slice(0, a_size);
    let q = aq.slice(a_size);
    if (highlightLast) {
        q = `${q.slice(0, -1)}<span class="hl-temp">${q.slice(-1)}</span>`;
    }
    return `<span class="bits"><span class="reg-a">${a}</span><span class="reg-q">${q}</span></span>`;
}

/* One-row register table: cells are [label, valueHtml] pairs */
function regsTable(cells) {
    const tds = cells.map(([label, value]) => `<td>${label} = ${value}</td>`).join("");
    return `<table class="regs"><tbody><tr>${tds}</tr></tbody></table>`;
}

function regs(cells) {
    log(regsTable(cells));
}

/* Several register tables side by side, with space between them.
   Each item is [caption, cells]; the caption sits above its table. */
function regsGroup(...items) {
    const figures = items.map(([caption, cells]) =>
        `<figure class="regs-figure"><figcaption>${caption}</figcaption>${regsTable(cells)}</figure>`
    ).join("");
    log(`<div class="regs-group">${figures}</div>`);
}

/* Column-style addition: top + bottom = result */
function calc(top, topLabel, bottom, bottomLabel, result, resultLabel) {
    log(`<table class="calc"><tbody>` +
        `<tr><td class="op"></td><td>${bits(top)}</td><td class="calc-label">${topLabel}</td></tr>` +
        `<tr><td class="op">+</td><td>${bits(bottom)}</td><td class="calc-label">${bottomLabel}</td></tr>` +
        `<tr class="calc-total"><td class="op"></td><td>${bits(result)}</td><td class="calc-label">${resultLabel}</td></tr>` +
        `</tbody></table>`);
}

/* ---------- HELPER FUNCTIONS ---------- */
function twosComplement(val, size) {
    const padded_val = val.padStart(size, "0");
    const onesComp = [...padded_val].map(bit => (bit === "0" ? "1" : "0")).join("");
    const sum = (BigInt(`0b${onesComp}`) + 1n).toString(2);
    return sum.padStart(size, "0").slice(-size);
}

function shiftLeft(val, size) {
    return (val + "0").slice(-size);
}

function addBits(valA, valB) {
    const size = Math.max(valA.length, valB.length);
    const sum = (BigInt(`0b${valA}`) + BigInt(`0b${valB}`)).toString(2);
    return sum.padStart(size, "0").slice(-size);
}

/* ---------- PRINTING FUNCTIONS ---------- */
function printSum(a, m, is_neg = 0) {
    const sum = addBits(a, m);
    if (is_neg) {
        para(`The previous MSb of A was 0, ` +
            `so we <span class="red">subtract M</span> (add &minus;M).`);
        calc(a, "A", m, "&minus;M", sum, "New A");
    } else {
        para(`The previous MSb of A was 1, ` +
            `so we <span class="green">add M</span>.`);
        calc(a, "A", m, "M", sum, "New A");
    }
}

/* A and Q side by side, with the combined AQ in its own row below them */
function printAQ(aq, a_size) {
    log(`<div class="regs-stack">` +
        regsTable([["A", bits(aq.slice(0, a_size))], ["Q", bits(aq.slice(a_size))]]) +
        regsTable([["AQ", aqBits(aq, a_size)]]) +
        `</div>`);
}

function printShift(old_aq, new_aq, a_size) {
    para("Shift AQ left by 1 bit. " +
        "A 0 is placed in the LSb of Q for now.");
    regsGroup(
        ["Before", [["AQ", aqBits(old_aq, a_size)]]],
        ["After", [["AQ", aqBits(new_aq, a_size, true)]]],
    );
}

function printComplementA(aq, a_size) {
    const a = aq.slice(0, a_size);
    const q = aq.slice(a_size);
    const new_lsb = a[0] === "0" ? "1" : "0";
    const new_q = q.slice(0, -1) + new_lsb;
    para(`The MSb of A is ` +
        `<span class="bits">${a[0]}</span>, so its complement ` +
        `<span class="bits">${new_lsb}</span> goes into the LSb of Q.`);
    regs([
        ["A", bits(a, 0)],
        ["New Q", bits(new_q, new_q.length - 1)],
    ]);
}

function printRestore(a, m) {
    const sum = addBits(a, m);
    para("The MSb of A is 1 (A is negative), so we restore A by adding M back.");
    calc(a, "A", m, "M", sum, "New A");
}

/* ---------- MAIN ---------- */
function divide(input1, input2, input3, is_decimal) {
    log(`<h2 class="solution-title">Solution:</h2>`);
    heading("Initialization");

    const q_size = parseInt(input3, 10);
    if (!Number.isInteger(q_size) || q_size < 1) {
        throw new Error("Data size must be a positive whole number.");
    }

    let dividend_neg = false;
    let divisor_neg = false;
    if (is_decimal) {
        const parse = (str, label, width) => {
            const clean = str.replace(/\s+/g, "");
            if (!/^-?\d+$/.test(clean)) {
                throw new Error(`Invalid decimal ${label}: "${str}". Enter a whole number.`);
            }
            const value = BigInt(clean);
            if (value >= 0n) return { neg: false, bits: value.toString(2), mag: value.toString(2) };
            if (value < -(1n << BigInt(width - 1))) {
                throw new Error(`The ${label} ${clean} does not fit in ${width} bits (2's complement).`);
            }
            const mag = (-value).toString(2);
            return { neg: true, bits: twosComplement(mag, width), mag };
        };
        const dvd = parse(input1, "dividend", q_size);
        const dvs = parse(input2, "divisor", q_size + 1);
        dividend_neg = dvd.neg;
        divisor_neg = dvs.neg;

        para("Converting the operands to binary.");
        regs([
            ["Dividend", bits(dvd.bits) + (dvd.neg ? " <span class=\"muted\">(2's complement)</span>" : "")],
            ["Divisor", bits(dvs.bits) + (dvs.neg ? " <span class=\"muted\">(2's complement)</span>" : "")],
        ]);
        if (dvd.neg || dvs.neg) {
            note("<strong>Note:</strong> The algorithm divides the magnitudes. " +
                "If the result should be negative, the sign is applied at the end.");
            regs([
                ["|Dividend|", bits(dvd.mag)],
                ["|Divisor|", bits(dvs.mag)],
            ]);
        }
        input1 = dvd.mag;
        input2 = dvs.mag;
    } else {
        if (!/^[01\s]+$/.test(input1)) throw new Error(`Invalid binary dividend: "${input1}".`);
        if (!/^[01\s]+$/.test(input2)) throw new Error(`Invalid binary divisor: "${input2}".`);
    }

    const a_size = q_size + 1;
    let q = input1.replace(/\s+/g, "").padStart(q_size, "0");
    let m = input2.replace(/\s+/g, "").padStart(a_size, "0");
    let neg_m = twosComplement(m, a_size);

    if (/^0*$/.test(m)) throw new Error("Division by zero: the divisor cannot be 0.");

    /* M is a_size bits wide and its MSb acts as the sign bit, so the divisor
       must fit in size bits: at most 2^size - 1. */
    const max_divisor = (1n << BigInt(q_size)) - 1n;
    const divisor_value = BigInt(`0b${m}`);
    if (divisor_value > max_divisor) {
        throw new Error(`The divisor ${divisor_value} is too large: ` +
            `it cannot be above 2^${q_size} - 1 = ${max_divisor} for a ${q_size}-bit data size.`);
    }

    if (q.length > q_size) throw new Error(`The dividend does not fit in ${q_size} bits.`);
    if (m.length > a_size) throw new Error(`The divisor does not fit in ${a_size} bits.`);

    let aq = "0".repeat(a_size) + q;

    para(`A starts at 0 (${a_size} bits), Q holds the dividend (${q_size} bits), ` +
        "M holds the divisor, and &minus;M is its 2's complement.");
    regs([
        ["A", bits(aq.slice(0, a_size))],
        ["Q", bits(q)],
        ["M", bits(m)],
        ["&minus;M", bits(neg_m)],
    ]);
    para(`Because Q is ${q_size} bit${q_size > 1 ? "s" : ""} long, we perform ${q_size} ` +
        `pass${q_size > 1 ? "es" : ""}.`);

    for (let i = 0; i < q_size; i++) {
        const prev_aq = aq;
        const adding = prev_aq[0] === "1";
        heading(`Pass #${i + 1}`, adding ? tag("add", "A + M") : tag("sub", "A − M"));

        aq = shiftLeft(aq, a_size + q_size);
        printShift(prev_aq, aq, a_size);

        if (adding) {
            printSum(aq.slice(0, a_size), m);
            aq = addBits(aq.slice(0, a_size), m) + aq.slice(a_size);
        } else {
            printSum(aq.slice(0, a_size), neg_m, 1);
            aq = addBits(aq.slice(0, a_size), neg_m) + aq.slice(a_size);
        }

        printComplementA(aq, a_size);
        const lsb = aq[0] === "0" ? "1" : "0";
        aq = aq.slice(0, -1) + lsb;

        para("Registers after this pass:");
        printAQ(aq, a_size);
    }

    if (aq[0] === "1") {
        heading("Restore", tag("add", "A + M"));
        printRestore(aq.slice(0, a_size), m);
        aq = addBits(aq.slice(0, a_size), m) + aq.slice(a_size);

        printAQ(aq, a_size);
    } else {
        para("The MSb of A is 0 after the last pass, so no restore step is needed.");
    }

    const q_mag = aq.slice(a_size);
    const r_mag = aq.slice(0, a_size);

    heading("Final Result");
    para("Q holds the quotient and A holds the remainder.");
    regs([["AQ", aqBits(aq, a_size)]]);
    answer(`Quotient: ${q_mag} <span class="answer-dec">(${BigInt(`0b${q_mag}`)})</span>`);
    answer(`Remainder: ${r_mag} <span class="answer-dec">(${BigInt(`0b${r_mag}`)})</span>`);

    if (is_decimal && (dividend_neg || divisor_neg)) {
        const q_neg = dividend_neg !== divisor_neg && BigInt(`0b${q_mag}`) !== 0n;
        const r_neg = dividend_neg && BigInt(`0b${r_mag}`) !== 0n;
        const q_final = q_neg ? twosComplement(q_mag, q_size) : q_mag;
        const r_final = r_neg ? twosComplement(r_mag, a_size) : r_mag;

        heading("Signed Result");
        para("The quotient is negative when exactly one operand is negative; " +
            "the remainder takes the sign of the dividend.");
        answer(`Quotient: ${q_final} <span class="answer-dec">(${q_neg ? "&minus;" : ""}${BigInt(`0b${q_mag}`)})</span>`);
        answer(`Remainder: ${r_final} <span class="answer-dec">(${r_neg ? "&minus;" : ""}${BigInt(`0b${r_mag}`)})</span>`);
    }
}

/* ---------- FORM WIRING ---------- */
function appendHighlightedWarning(parent, text) {
    const importantText = /(data size|positive whole number|invalid decimal|whole number|does not fit|division by zero|cannot be 0|does not fit in \d+ bits|too large)/gi;
    let lastIndex = 0;
    for (const match of text.matchAll(importantText)) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
        const emphasis = document.createElement("strong");
        emphasis.textContent = match[0];
        parent.appendChild(emphasis);
        lastIndex = match.index + match[0].length;
    }
    parent.appendChild(document.createTextNode(text.slice(lastIndex)));
}

document.getElementById("divide-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.target;
    const warnings = document.getElementById("warnings-div");
    const result = document.getElementById("result-div");

    out = "";
    warnings.textContent = "";
    result.innerHTML = "";

    try {
        divide(
            form.dividend.value,
            form.divisor.value,
            form["data-size"].value,
            form["operand-type"].value === "decimal"
        );
        result.innerHTML = out;
    } catch (error) {
        const message = document.createElement("p");
        appendHighlightedWarning(message, error.message);
        warnings.appendChild(message);
    }
});
