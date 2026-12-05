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

// Returns shifted left binary integer (by 1)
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
        console.log(`Since the previous MSb of A is 0, M will be ${styleText('red', 'negative.')}`);
    } else {
        console.log(`Since the previous MSb of A is 1, M will be ${styleText('green', 'positive.')}`);
    }
    console.log(`Sum of A & ${is_neg == 0 ? "M" : "-M"}: ${a} (A) + ${m} (${is_neg == 0 ? "M" : "-M"}) = ${sum}`);
}

// Prints A, Q, and AQ currently
function printAQ(aq, a_size) {
    const a = aq.slice(0, a_size);
    const q = aq.slice(a_size);
    
    console.log(`\nA:          ${a}`);
    console.log(`Q:          ${q}`);
    console.log(`AQ:         ${aq}`);
}

// Prints restoration for the last step: A = A + M
function printRestore(a, m) {
    const sum = addBits(a, m);
    console.log("Since the MSb of A is 1 (A is negative), restore A (A = A + M).");
    console.log(`Sum of A & M: ${a} (A) + ${m} (M) = ${sum}`);
}

/*
 * ****************************************
 *                 MAIN 
 * ****************************************
 */
async function main() {
    const rl = readline.createInterface({ input, output });

    try {
        // Prompt input
        const input1 = await rl.question('Enter dividend: ');     // Input Q
        const input2 = await rl.question('Enter divisor: ');      // Input M
        const input3 = await rl.question('Enter data size of the dividend (bits): ');

        // Initialize data
        const q_size = parseInt(input3, 10);                      // int Q size
        const a_size = q_size + 1;                                // int A size
        let q = input1.replace(/\s+/g, "").padStart(q_size, "0"); // string Q
        let m = input2.replace(/\s+/g, "").padStart(a_size, "0"); // string M
        let neg_m = twosComplement(m, a_size);                    // string -M (2's comp.)

        // Process
        let aq = "0".repeat(a_size) + q;                          // AQ

        for (let i = 0; i < q_size; i++) {
            console.log(`\n${styleText('yellow', `---------- Pass #${i + 1} ----------`)}`);

            const prev_msb = aq[0];                               // Previous MSb of AQ
            aq = shiftLeft(aq, a_size + q_size);                  // Shift AQ << 1
            console.log(`Shifted AQ: ${aq}`);

            if (prev_msb === "1") {                               // If previous MSb == 1: A = A+M
                printSum(aq.slice(0, a_size), m);
                aq = addBits(aq.slice(0, a_size), m) + aq.slice(a_size);
            } else {                                              // Else: A = A+(-M)
                printSum(aq.slice(0, a_size), neg_m, 1);
                aq = addBits(aq.slice(0, a_size), neg_m) + aq.slice(a_size);
            }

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
        console.log(`\n${styleText('yellow', '---------- Final Result ----------')}`)
        console.log(`AQ:            ${aq}`);
        console.log(`Quotient (Q):  ${aq.slice(a_size)}`);
        console.log(`Remainder (A): ${aq.slice(0, a_size)}`);
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    } finally {
        rl.close();
    }
}

main();
