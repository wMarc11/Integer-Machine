#!/usr/bin/env node

/*
 * ****************************************
 *               PSEUDOCODE 
 * ****************************************
 */
/*
Non-restoring division step-by-step

1. Get dividend Q and divisor M
2. Get q_size in bits (bits of Q)
3. Get placeholder AQ (A left side of Q, size of q_size + 1, then appended Q)
4. AQ will now have a_size + q_size
5. store MSb of A
5. Loop q_size times
    a. Shift AQ << 1
    b. If previous MSb of A == 1
        A = A+M
    c. Else
        A = A+(-M)
    d. LSb of AQ = !MSb of A
    e. prev_aq = AQ
6. If MSb of A == 1: A = A+M
7. Q is quotient
8. A is remainder
*/

import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { styleText } from 'node:util';

/*
 * ****************************************
 *            HELPER FUNCTIONS 
 * ****************************************
 */
// Returns 2's complement of a binary integer
function twosComplement(val, size) {
    const padded_val = val.padStart(size, "0");
    const onesComp = [...padded_val].map(bit => (bit === "0" ? "1" : "0")).join("");
    const sum = (BigInt(`0b${onesComp}`) + 1n).toString(2);
    return sum.padStart(size, "0").slice(-size);
}

// Returns shifted left binary integer (by 1 bit)
function shiftLeft(val, size) {
    return (val + "0").slice(-size);
}

// Returns sum of two binary integers
function addBits(valA, valB) {
    const size = Math.max(valA.length, valB.length)
    const sum = (BigInt(`0b${valA}`) + BigInt(`0b${valB}`)).toString(2);
    return sum.padStart(size, "0").slice(-size);
}

/*
 * ****************************************
 *           PRINTING FUNCTIONS 
 * ****************************************
 */
// Prints sum breakdown of A = A + M
function printSum(a, m, is_neg = 0) {
    const sum = addBits(a, m);
    if (is_neg) {
        console.log(`Sum of A: Since the previous MSb of A is 0, M will be ${styleText('red', 'negative.')}`);
    } else {
        console.log(`Sum of A: Since the previous MSb of A is 1, M will be ${styleText('green', 'positive.')}`);
    }
    console.log(`   New A: ${a} (A) + ${m} (${is_neg == 0 ? "M" : "-M"}) = ${sum}\n`);
}

// Prints A, Q, and AQ currently
function printAQ(aq, a_size) {
    const a = aq.slice(0, a_size);
    const q = aq.slice(a_size);
    console.log(`A:  ${a}`);
    console.log(`Q:  ${q}`);
    console.log(`AQ: ${aq}\n`);
}

// Prints the shift of AQ to the left by 1 bit
function printShift(old_aq, new_aq) {
    console.log(`Shift AQ to the left by 1 bit (0 is temporarily placed):
    Before: ${old_aq} ← 0
    After:  ${new_aq}\n`);
}

// Prints the complement of the MSb of A into LSb of Q
function printComplementA(aq, a_size) {
    const a = aq.slice(0, a_size);
    const q = aq.slice(a_size);
    const new_lsb = a[0] === "0" ? "1" : "0";
    console.log(`The complement of MSb of A will be put into the LSb of Q:
    A:        ${a}
    Q:         ${q}
    MSb of A:  ${a[0].padStart(a_size - 1, " ")}
    Complmnt:  ${new_lsb.padStart(a_size - 1, " ")}
               ${"↓".padStart(a_size - 1, " ")}
    New Q:     ${q.slice(0, -1) + new_lsb}\n`);
}

// Prints restoration for the last step: A = A + M
function printRestore(a, m) {
    const sum = addBits(a, m);
    console.log("Since the MSb of A is 1 (A is negative), restore A (A = A + M).");
    console.log(`   New A: ${a} (A) + ${m} (M) = ${sum}\n`);
}

/*
 * ****************************************
 *                 MAIN 
 * ****************************************
 */
async function main() {
    const rl = readline.createInterface({ input, output });

    try {
        console.log(`\n${styleText('yellow', '---------- Initialization ----------')}`)
        // Prompt number format (repeats until valid)
        let format = "";
        while (format !== "d" && format !== "b") {
            const answer = await rl.question('Are the dividend and divisor in decimal or binary? (d/b): ');
            const choice = answer.trim().toLowerCase();
            if (choice === "d" || choice === "decimal") format = "d";
            else if (choice === "b" || choice === "binary") format = "b";
            else console.log('Invalid choice. Please enter "d" for decimal or "b" for binary.');
        }
        const is_decimal = format === "d";

        // Prompt input
        let input1 = await rl.question('Enter dividend: ');       // Input Q
        let input2 = await rl.question('Enter divisor: ');        // Input M
        const input3 = await rl.question('Enter data size of the dividend (bits): ');

        // Convert decimal inputs to binary
        let dividend_neg = false;
        let divisor_neg = false;
        if (is_decimal) {
            const dec_q_size = parseInt(input3, 10);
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
            const dvd = parse(input1, "dividend", dec_q_size);
            const dvs = parse(input2, "divisor", dec_q_size + 1);
            dividend_neg = dvd.neg;
            divisor_neg = dvs.neg;

            console.log(`\nDividend in binary: ${dvd.bits}${dvd.neg ? " (2's complement)" : ""}`);
            console.log(`Divisor in binary:  ${dvs.bits}${dvs.neg ? " (2's complement)" : ""}`);
            if (dvd.neg || dvs.neg) {
                console.log("\nNote: The algorithm divides the magnitudes; If the result is negative, sign is applied");
                console.log(`Dividend magnitude: ${dvd.mag}`);
                console.log(`Divisor magnitude:  ${dvs.mag}`);
            }
            input1 = dvd.mag;
            input2 = dvs.mag;
        }

        // Initialize data
        const q_size = parseInt(input3, 10);                      // int Q size
        const a_size = q_size + 1;                                // int A size
        let q = input1.replace(/\s+/g, "").padStart(q_size, "0"); // string Q
        let m = input2.replace(/\s+/g, "").padStart(a_size, "0"); // string M
        let neg_m = twosComplement(m, a_size);                    // string -M (2's comp.)

        if (/^0*$/.test(m)) throw new Error("Division by zero: the divisor cannot be 0.");

        // Process
        let aq = "0".repeat(a_size) + q;                          // AQ

        for (let i = 0; i < q_size; i++) {
            console.log(`\n${styleText('yellow', `------------- Pass #${i + 1} -------------`)}`);

            const prev_aq = aq;                                   // Previous AQ
            aq = shiftLeft(aq, a_size + q_size);                  // Shift AQ << 1
            printShift(prev_aq, aq);

            if (prev_aq[0] === "1") {                             // If previous MSb == 1: A = A+M
                printSum(aq.slice(0, a_size), m);
                aq = addBits(aq.slice(0, a_size), m) + aq.slice(a_size);
            } else {                                              // Else: A = A+(-M)
                printSum(aq.slice(0, a_size), neg_m, 1);
                aq = addBits(aq.slice(0, a_size), neg_m) + aq.slice(a_size);
            }

            printComplementA(aq, a_size);
            const lsb = aq[0] === "0" ? "1" : "0";
            aq = aq.slice(0, -1) + lsb;                           // LSb of Q = !MSb of A

            printAQ(aq, a_size);
        }

        if (aq[0] === "1") {                                      // If MSb of A == 1: A = A+M
            console.log(`${styleText('blue', '--- Restore (Current Step) ---')}`)
            printRestore(aq.slice(0, a_size), m);
            aq = addBits(aq.slice(0, a_size), m) + aq.slice(a_size);

            printAQ(aq, a_size);
        }

        // Display final output
        console.log(`${styleText('yellow', '---------- Final Result ----------')}`)
        console.log(`AQ:        ${aq}`);
        console.log(`Quotient:  ${aq.slice(a_size)}`);
        console.log(`Remainder: ${aq.slice(0, a_size)}`);
        console.log(`Quotient in decimal:  ${BigInt(`0b${aq.slice(a_size)}`)}`);
        console.log(`Remainder in decimal: ${BigInt(`0b${aq.slice(0, a_size)}`)}`);

        // Apply signs (decimal input only): quotient is negative if the signs differ,
        // remainder takes the sign of the dividend
        if (is_decimal && (dividend_neg || divisor_neg)) {
            const q_mag = aq.slice(a_size);
            const r_mag = aq.slice(0, a_size);
            const q_neg = dividend_neg !== divisor_neg && BigInt(`0b${q_mag}`) !== 0n;
            const r_neg = dividend_neg && BigInt(`0b${r_mag}`) !== 0n;
            const q_final = q_neg ? twosComplement(q_mag, q_size) : q_mag;
            const r_final = r_neg ? twosComplement(r_mag, a_size) : r_mag;

            console.log(`\n${styleText('yellow', '---------- Signed Result ----------')}`);
            console.log(`Quotient:  ${q_final}${q_neg ? " (2's complement)" : ""} = ${q_neg ? "-" : ""}${BigInt(`0b${q_mag}`)}`);
            console.log(`Remainder: ${r_final}${r_neg ? " (2's complement)" : ""} = ${r_neg ? "-" : ""}${BigInt(`0b${r_mag}`)}`);
        }
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    } finally {
        rl.close();
    }
}

main();
