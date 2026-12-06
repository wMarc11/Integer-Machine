/*
 * console.log output is appended to #result-div; errors go to #warnings-div.
 */

/* ---------- OUTPUT ---------- */
let out = "";
const log = (text = "") => { out += text + "\n"; };               // stands in for console.log
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const styleText = (color, text) => `<span class="${color}">${esc(text)}</span>`;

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
        log(`Sum of A: Since the previous MSb of A is 0, M will be ${styleText('red', 'negative.')}`);
    } else {
        log(`Sum of A: Since the previous MSb of A is 1, M will be ${styleText('green', 'positive.')}`);
    }
    log(`   New A: ${a} (A) + ${m} (${is_neg == 0 ? "M" : "-M"}) = ${sum}\n`);
}

function printAQ(aq, a_size) {
    const a = aq.slice(0, a_size);
    const q = aq.slice(a_size);
    log(`A:  ${a}`);
    log(`Q:  ${q}`);
    log(`AQ: ${aq}\n`);
}

function printShift(old_aq, new_aq) {
    log(`Shift AQ to the left by 1 bit (0 is temporarily placed):
    Before: ${old_aq} ← 0
    After:  ${new_aq}\n`);
}

function printComplementA(aq, a_size) {
    const a = aq.slice(0, a_size);
    const q = aq.slice(a_size);
    const new_lsb = a[0] === "0" ? "1" : "0";
    log(`The complement of MSb of A will be put into the LSb of Q:
    A:        ${a}
    Q:         ${q}
    MSb of A:  ${a[0].padStart(a_size - 1, " ")}
    Complmnt:  ${new_lsb.padStart(a_size - 1, " ")}
               ${"↓".padStart(a_size - 1, " ")}
    New Q:     ${q.slice(0, -1) + new_lsb}\n`);
}

function printRestore(a, m) {
    const sum = addBits(a, m);
    log("Since the MSb of A is 1 (A is negative), restore A (A = A + M).");
    log(`   New A: ${a} (A) + ${m} (M) = ${sum}\n`);
}

/* ---------- MAIN ---------- */
function divide(input1, input2, input3, is_decimal) {
    log(`\n${styleText('yellow', '---------- Initialization ----------')}`);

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

        log(`\nDividend in binary: ${dvd.bits}${dvd.neg ? " (2's complement)" : ""}`);
        log(`Divisor in binary:  ${dvs.bits}${dvs.neg ? " (2's complement)" : ""}`);
        if (dvd.neg || dvs.neg) {
            log("\nNote: The algorithm divides the magnitudes; If the result is negative, sign is applied");
            log(`Dividend magnitude: ${dvd.mag}`);
            log(`Divisor magnitude:  ${dvs.mag}`);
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
    if (q.length > q_size) throw new Error(`The dividend does not fit in ${q_size} bits.`);
    if (m.length > a_size) throw new Error(`The divisor does not fit in ${a_size} bits.`);

    let aq = "0".repeat(a_size) + q;

    for (let i = 0; i < q_size; i++) {
        log(`\n${styleText('yellow', `------------- Pass #${i + 1} -------------`)}`);

        const prev_aq = aq;
        aq = shiftLeft(aq, a_size + q_size);
        printShift(prev_aq, aq);

        if (prev_aq[0] === "1") {
            printSum(aq.slice(0, a_size), m);
            aq = addBits(aq.slice(0, a_size), m) + aq.slice(a_size);
        } else {
            printSum(aq.slice(0, a_size), neg_m, 1);
            aq = addBits(aq.slice(0, a_size), neg_m) + aq.slice(a_size);
        }

        printComplementA(aq, a_size);
        const lsb = aq[0] === "0" ? "1" : "0";
        aq = aq.slice(0, -1) + lsb;

        printAQ(aq, a_size);
    }

    if (aq[0] === "1") {
        log(`${styleText('blue', '--- Restore (Current Step) ---')}`);
        printRestore(aq.slice(0, a_size), m);
        aq = addBits(aq.slice(0, a_size), m) + aq.slice(a_size);

        printAQ(aq, a_size);
    }

    log(`${styleText('yellow', '---------- Final Result ----------')}`);
    log(`AQ:        ${aq}`);
    log(`Quotient:  ${aq.slice(a_size)}`);
    log(`Remainder: ${aq.slice(0, a_size)}`);
    log(`Quotient in decimal:  ${BigInt(`0b${aq.slice(a_size)}`)}`);
    log(`Remainder in decimal: ${BigInt(`0b${aq.slice(0, a_size)}`)}`);

    if (is_decimal && (dividend_neg || divisor_neg)) {
        const q_mag = aq.slice(a_size);
        const r_mag = aq.slice(0, a_size);
        const q_neg = dividend_neg !== divisor_neg && BigInt(`0b${q_mag}`) !== 0n;
        const r_neg = dividend_neg && BigInt(`0b${r_mag}`) !== 0n;
        const q_final = q_neg ? twosComplement(q_mag, q_size) : q_mag;
        const r_final = r_neg ? twosComplement(r_mag, a_size) : r_mag;

        log(`\n${styleText('yellow', '---------- Signed Result ----------')}`);
        log(`Quotient:  ${q_final}${q_neg ? " (2's complement)" : ""} = ${q_neg ? "-" : ""}${BigInt(`0b${q_mag}`)}`);
        log(`Remainder: ${r_final}${r_neg ? " (2's complement)" : ""} = ${r_neg ? "-" : ""}${BigInt(`0b${r_mag}`)}`);
    }
}

/* ---------- FORM WIRING ---------- */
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
        warnings.textContent = error.message;
    }
});
