/* Representation of a binary integer.
   Negative numbers are represented using 2's complement. */
class BinaryNum {
	constructor(bitArr) {
		// Array of bits representing the number
		for (const bit of bitArr) {
			if (bit !== 0 && bit !== 1) {
				throw new RangeError("Cannot make a binary number from " +
					"digits that are not 0 or 1, the digits given were: " +
					bitArr);
			}
		}
		this.bitArr = bitArr;
	}
	
	// Factory method that accepts a valid binary string
	static fromString(binaryStr) {
		if (!isBinary(binaryStr)) {
			throw new RangeError("Input is not a binary string. " +
				"It should only contain 1s and 0s. " +
				"Note that negative signs are not valid because " +
				"the binary number should use 2's complement.");
		}
		const bitArr = [];
		for (const char of binaryStr) {
			bitArr.push(parseInt(char));
		}
		/* Bits go from lowest to highest place value
		   to make addition more convenient */
		bitArr.reverse();
		return new BinaryNum(bitArr);
	}

	/* Factory method that returns a BinaryNum with all 0s with a length
	   of a certain number of bits. */
	static zero(nBits) {
		return new BinaryNum(Array(nBits).fill(0));
	}
	
	toString() {
		return this.bitArr.toReversed().join("");
	}
	
	// Creates a copy of this object.
	createCopy() {
		return new BinaryNum([...this.bitArr]);
	}
	
	// Returns a copy with all bits flipped.
	flipBits() {
		const copy = this.createCopy();
		copy.bitArr = copy.bitArr.map(flipBit);
		return copy;
	}
	
	/* Adds the value of this object to another binaryNum object.
	   Returns the sum and does not modify the operands. */
	add(otherNum) {
		if (this.bitArr.length !== otherNum.bitArr.length) {
			throw new RangeError("Lengths of operands do not match");
		}
		
		const length = this.bitArr.length;
		let carry = 0; // carry-in for the first sum is 0
		const sumBitArr = [];
		for (let i = 0; i < length; i++) {
			let sum;
			({ sum, carry } = addBits(this.bitArr[i], otherNum.bitArr[i], carry));
			sumBitArr.push(sum);
		}
		
		return new BinaryNum(sumBitArr);
	}
	
	// Returns a copy, sign-extended to the target number of bits.
	signExtend(targetNBits) {
		const copy = this.createCopy();
		
		if (copy.bitArr.length == targetNBits) {
			return copy;
		} else if (copy.bitArr.length > targetNBits) {
			throw new RangeError("Input has more bits than target");
		}
		
		const signBit = copy.bitArr.at(-1);
		const bitsToAdd = targetNBits - copy.bitArr.length;
		for (let i = 0; i < bitsToAdd; i++) {
			copy.bitArr.push(signBit);
		}
		
		return copy;
	}

	// Returns a copy that only keeps the least significant N bits.
	truncate(targetNBits) {
		if (this.bitArr.length == targetNBits) {
			return this.createCopy();
		} else if (this.bitArr.length < targetNBits) {
			throw new RangeError("Input has less bits than target");
		}

		const truncatedArr = this.bitArr.slice(0, targetNBits);
		return new BinaryNum(truncatedArr);
	}
	
	/* Applies 2's complement to a copy of the number
	   and returns it. */
	get2sComplement() {
		if (this.bitArr.length === 1) {
			return this.createCopy();
		}
		const copy = this.flipBits();
		let one = BinaryNum.fromString("01"); // positive 1
		one = one.signExtend(this.bitArr.length);
		return copy.add(one);
	}
	
	/* Subtracts another binaryNum from this number using 2's
	   complement. Returns the difference and does not modify
	   the operands. */
	subtract(otherNum) {
		const negOtherNum = otherNum.get2sComplement();
		return this.add(negOtherNum);
	}

	/* Returns the sign bit (the most significant bit). */
	getSignBit() {
		return this.bitArr.at(-1);
	}

	/* Returns the least significant bit. */
	getLSBit() {
		return this.bitArr[0];
	}

	/* Returns a copy that is shifted to the right one bit. The bit to
	   shift in is passed as a parameter. */
	genericRightShift(bitToShiftIn) {
		const copy = this.createCopy();
		copy.bitArr.shift(); // shift removes first element from array
		copy.bitArr.push(bitToShiftIn);
		return copy;
	}

	/* Returns a copy that is arithmetic shifted to the right one bit.
	   Note: Arithmetic right shift means to shift in the sign bit. */
	arithmeticRightShift() {
		return this.genericRightShift(this.getSignBit());
	}

	/* Concatenates this BinaryNum with another BinaryNum. Returns the
	   concatenated number instead of modifying the original. */
	concatenate(otherNum) {
		const numStr = this.toString() + otherNum.toString();
		return BinaryNum.fromString(numStr);
	}
}

/* Checks if a string is valid binary (2's complement,
   so negative sign is invalid). */
function isBinary(str) {
	for (const char of str) {
		if (char !== "0" && char !== "1") {
			return false;
		}
	}
	return true;
}

function flipBit(bit) {
	return bit == 1 ? 0 : 1;
}

/* Adds two bits and a carry-in bit.
   Returns an object in the form {sum, carry}. */
function addBits(bit1, bit2, carryIn) {
	let sum = bit1 + bit2 + carryIn;
	const carry = Number(sum >= 2);
	sum %= 2;
	return {sum, carry};
	
}

/* Converts a positive decimal integer to binary and adds leading
   0s to fit the specified number of bits. The num argument should
   be a BigInt. Returns a BinaryNum object.
   Note: This function is capable of producing binary numbers that
   start with 1 (negative), even though the input is positive. */
function convertPosDecToBin(num, nBits) {
	const str = num.toString(2).padStart(nBits, "0");
	return BinaryNum.fromString(str);
}

/* Checks if a decimal integer can be represented in 2's complement
   binary in a certain number of bits. The num argument should be a
   BigInt. Returns true or false. */
function canNumBeRepresentedInNBits(num, nBits) {
	if (typeof num !== "bigint") {
		throw TypeError("num must be a BigInt");
	}
	if (nBits < 1) {
		throw RangeError("nBits must be at least 1, was: " + nBits);
	}
	const maxValue = 2n ** BigInt(nBits - 1) - 1n;
	const minValue = (maxValue + 1n) * -1n;
	return num <= maxValue && num >= minValue;
}

/* Returns the absolute value of a BigInt. */
function absBigInt(num) {
	return num < 0n ? -num : num;
}

/* Returns the lowest number of bits needed to represent a decimal
   integer in 2's complement binary. The num argument should be a
   BigInt. */
function leastBitsNeededToRepresentDec(num) {
	if (typeof num !== "bigint") {
		throw TypeError("num must be a BigInt");
	}
	if (num === 0n || num === -1n) {
		return 1;
	}
	// if num is negative, make it positive then subtract 1
	if (num < 0n) {
		num = -num;
		num -= 1n;
	}
	// then get the length of the unsigned binary representation and add 1
	return num.toString(2).length + 1;
}

/* Converts a decimal integer to 2's complement binary in a specified
   number of bits. The num argument should be a BigInt. If the integer
   cannot be represented in the specified number of bits, throws a
   RangeError. Returns a BinaryNum object. */
function convertDecToBin(num, nBits) {
	if (!canNumBeRepresentedInNBits(num, nBits)) {
		throw RangeError(`num cannot be represented in ${nBits} bits`);
	}
	// Get the binary equivalent of the absolute value
	const absNum = absBigInt(num);
	let binNum = convertPosDecToBin(absNum, nBits);

	// Then get 2's complement if the number was originally negative
	if (num < 0n) {
		binNum = binNum.get2sComplement();
	}

	return binNum;
}

/* Interprets a BinaryNum as an unsigned decimal integer. Returns
   a BigInt. */
function convertBinToPosDec(binaryNum) {
	const binaryStr = `0b${binaryNum.toString()}`;
	return BigInt(binaryStr);
}

/* Converts a BinaryNum from 2's complement representation to a signed
   decimal integer. Returns a BigInt. */
function convertBinToDec(binaryNum) {
	if (binaryNum.getSignBit() === 1) {
		// if binary num is negative (sign bit = 1)
		const posBinaryNum = binaryNum.get2sComplement();
		const decNum = convertBinToPosDec(posBinaryNum);
		return decNum * -1n;
	} else {
		// if binary num is positive (sign bit = 0)
		return convertBinToPosDec(binaryNum);
	}
}

/* Performs an arithmetic right shift on the combined binary
   number A Q Q_-1 for the purposes of sequential circuit
   multiplication.

   The parameters a and q should be BinaryNums. Q_-1 is not
   a parameter because its initial value does not affect the
   result of the shift.
   
   Returns an array containing the new values of A, Q, and
   Q_-1, in that order. */
function arithmeticRightShiftAQQNeg1(a, q) {
	const bitShiftedOutFromA = a.getLSBit();
	// Q_-1 gets the bit shifted out from Q
	const newQSubNeg1 = q.getLSBit();
	const newA = a.arithmeticRightShift();
	const newQ = q.genericRightShift(bitShiftedOutFromA);
	return [newA, newQ, newQSubNeg1];
}

/* Returns an HTML table made from a 1D array of strings. The
   table would have one row. Returns a string containing the
   inner HTML of the table (the stuff within <table></table>). */
function makeHtmlTableFromArr(arr) {
	let tableStr = "<tbody><tr>";
	for (const elem of arr) {
		tableStr += `<td>${elem}</td>`;
	}
	tableStr += "</tr></tbody>";
	return tableStr;
}

/* Makes an object that represents an HTML element. */
function makeHtmlElemObj(tag, content) {
	return { tag, content };
}

/* A collection of objects representing HTML elements,
   packaged together with helper functions. */
class HtmlElementArray {
	constructor() {
		this.innerArray = [];
		this.warnings = [];
	}

	pushElement(tag, content) {
		this.innerArray.push(makeHtmlElemObj(tag, content));
	}

	pushTable(arr) {
		this.pushElement("table", makeHtmlTableFromArr(arr));
	}

	pushCalculation(top, topLabel, bottom, bottomLabel, result, resultLabel) {
		this.innerArray.push({ tag: "table", className: "calc", content: `<tbody>` +
			`<tr><td class="op"></td><td><span class="bits">${top}</span></td>` +
			`<td class="calc-label">${topLabel}</td></tr>` +
			`<tr><td class="op">+</td><td><span class="bits">${bottom}</span></td>` +
			`<td class="calc-label">${bottomLabel}</td></tr>` +
			`<tr class="calc-total"><td class="op"></td>` +
			`<td><span class="bits">${result}</span></td>` +
			`<td class="calc-label">${resultLabel}</td></tr></tbody>` });
	}

	pushWarning(str) {
		this.warnings.push(str);
	}
}

/* Capitalizes a string. */
function capitalize(str) {
	return str.charAt(0).toUpperCase() + str.slice(1);
}

/* Performs the sequential circuit binary multiplier algorithm.
   Multiplicand and multiplier should be BinaryNums with the
   same length. It also returns an array that describes HTML
   elements that should be displayed on the page.

   The htmlElementArray parameter should be of the HtmlElementArray
   class. It is a parameter so that this function can add more HTML
   elements to an existing array. 
   
   Returns an object with the properties
   htmlElements, answerInBinary, and answerInDecimal.
   htmlElements is an array that contains objects with the
   properties tag and content. answerInBinary is a BinaryNum,
   and answerInDecimal is a BigInt. */
function doSeqMult(multiplicand, multiplier, htmlElementArray = new HtmlElementArray()) {
	const nBits = multiplicand.bitArr.length;

	let m = multiplicand.createCopy();
	let negM = m.get2sComplement();

	/* if the negative version of the multiplicand cannot be represented in the same number of bits,
	   which only happens if the multiplicand is the most negative number possible for that number
	   of bits (example: -16 can be represented in 5 bits, but not +16) */
	if (m.getSignBit() === negM.getSignBit() && m.getSignBit() === 1) {
		htmlElementArray.pushWarning("The negative version of the multiplicand (which is obtained " +
			`by performing 2's complement) cannot be represented properly in ${nBits} bit` +
			`${nBits > 1 ? "s" : ""}.`);
	}

	htmlElementArray.pushElement("h2", "Initialization");
	htmlElementArray.pushElement("p", "M is initialized to the multiplicand. " +
		"We also get -M by performing 2's complement, and we write " +
		"it down so we can use it later.");
	htmlElementArray.pushTable([`M = ${m}`, `-M = ${negM}`]);

	let a = BinaryNum.zero(nBits);
	let q = multiplier.createCopy();
	let qSubNeg1 = 0;

	htmlElementArray.pushElement("p", "A is initialized to 0, Q is initialized " +
		"to the multiplier, and Q<sub>-1</sub> is initialized to 0.");
	htmlElementArray.pushTable([`A = ${a}`, `Q = ${q}`, `Q<sub>-1</sub> = ${qSubNeg1}`]);

	htmlElementArray.pushElement("p", "For the loop, because the multiplier is " +
		`${nBits} bits long, we perform ${nBits} passes.`);
	
	for (let i = 0; i < nBits; i++) {
		htmlElementArray.pushElement("h2", `Pass #${i + 1}`);

		// Q_0 Q_-1
		const q0QNeg1 = String(q.getLSBit()) + String(qSubNeg1);

		if (q0QNeg1 === "10") {
			const newA = a.add(negM);
			htmlElementArray.pushElement("p", "Because Q<sub>0</sub>Q<sub>-1</sub> = 10, " +
				"we set A = A - M.");
			htmlElementArray.pushCalculation(a, "A", negM, "&minus;M", newA, "New A");
			a = newA;
			htmlElementArray.pushTable([`A = ${a}`, `Q = ${q}`, `Q<sub>-1</sub> = ${qSubNeg1}`]);
		} else if (q0QNeg1 === "01") {
			const newA = a.add(m);
			htmlElementArray.pushElement("p", "Because Q<sub>0</sub>Q<sub>-1</sub> = 01, " +
				"we set A = A + M.");
			htmlElementArray.pushCalculation(a, "A", m, "M", newA, "New A");
			a = newA;
			htmlElementArray.pushTable([`A = ${a}`, `Q = ${q}`, `Q<sub>-1</sub> = ${qSubNeg1}`]);
		} else {
			htmlElementArray.pushElement("p", `Q<sub>0</sub>Q<sub>-1</sub> = ${q0QNeg1}. ` +
				"Since it is neither 10 nor 01, we do not modify A.");
		}

		htmlElementArray.pushElement("p", "Then, we arithmetic shift right AQQ<sub>-1</sub>.");
		[a, q, qSubNeg1] = arithmeticRightShiftAQQNeg1(a, q);
		htmlElementArray.pushTable([`A = ${a}`, `Q = ${q}`, `Q<sub>-1</sub> = ${qSubNeg1}`]);
	}

	htmlElementArray.pushElement("p", "Because the last pass has completed, we can now get the " +
		"final answer from the register combination AQ.");
	const answerInBinary = a.concatenate(q);
	const answerInDecimal = convertBinToDec(answerInBinary);
	htmlElementArray.pushElement("p", `AQ = ${answerInBinary}`);
	htmlElementArray.pushElement("h3", `Final answer (in binary): ${answerInBinary}`);
	htmlElementArray.pushElement("h3", `Final answer (in decimal): ${answerInDecimal}`);

	return { htmlElements: htmlElementArray.innerArray, answerInBinary, answerInDecimal };
}

/* Performs seq mult on two BinaryNums. Unlike doSeqMult, the multiplicand
   and multiplier are not assumed to be the correct number of bits. If either
   of them has a lower length than nBits, it gets sign-extended. If either of
   them has a higher length than nBits, this function throws an error. */
function doSeqMultOnBinary(multiplicand, multiplier, nBits,
	htmlElementArray = new HtmlElementArray()
) {
	/* Either sign-extends or truncates a BinaryNum into nBits, and puts
	   any messages into htmlElementArray. */
	function makeBinaryNumNBits(binaryNum, lowercaseName) {
		const capitalizedName = capitalize(lowercaseName);
		if (binaryNum.bitArr.length < nBits) {
			const newNum = binaryNum.signExtend(nBits);
			htmlElementArray.pushElement("p", `${capitalizedName} has less bits than ` +
				"the number of bits inputted, so we sign-extend it.");
			htmlElementArray.pushElement("p", `${binaryNum} &rarr; ${newNum}`);
			return newNum;
		} else if (binaryNum.bitArr.length > nBits) {
			htmlElementArray.pushWarning(`${capitalizedName} has more bits than the number of ` +
				"bits inputted, so it will be cut off to fit the number of bits.");
			const newNum = binaryNum.truncate(nBits);
			htmlElementArray.pushElement("p", `${capitalizedName} has more bits than the ` +
				"number of bits inputted, so it is cut off to fit the number of bits.");
			htmlElementArray.pushElement("p", `${binaryNum} &rarr; ${newNum}`);
			return newNum;
		}
		return binaryNum.createCopy();
	}

	multiplicand = makeBinaryNumNBits(multiplicand, "multiplicand");
	multiplier = makeBinaryNumNBits(multiplier, "multiplier");

	const { answerInBinary, answerInDecimal } = doSeqMult(multiplicand, multiplier, htmlElementArray);

	return { htmlElements: htmlElementArray.innerArray, answerInBinary, answerInDecimal };
}

/* Performs seq mult on two decimal integers (BigInts) by converting them to binary internally. */
function doSeqMultOnDecimal(multiplicand, multiplier, nBits,
	htmlElementArray = new HtmlElementArray()
) {
	/* Makes a decimal number into an n-bit binary number. If it cannot fit into n bits,
	   it gets truncated. This function also puts messages into htmlElementArray. */
	function makeDecimalNumNBits(decNum, lowercaseName) {
		const capitalizedName = capitalize(lowercaseName);

		const minNBits = leastBitsNeededToRepresentDec(decNum);
		let canFit = true;
		if (minNBits > nBits) {
			canFit = false;
		}

		let binaryNum;
		if (canFit) {
			binaryNum = convertDecToBin(decNum, nBits);
		} else {
			binaryNum = convertDecToBin(decNum, minNBits);
		}

		htmlElementArray.pushElement("p", `Converting the ${lowercaseName} to binary.`);
		htmlElementArray.pushElement("p", `${decNum} &rarr; ${binaryNum}`);

		if (!canFit) {
			htmlElementArray.pushWarning(`${capitalizedName} cannot be represented in the number of ` +
				"bits inputted, so it will be cut off to fit the number of bits.");
			const newNum = binaryNum.truncate(nBits);
			htmlElementArray.pushElement("p", `${capitalizedName} has more bits than the ` +
				"number of bits inputted, so it is cut off to fit the number of bits.");
			htmlElementArray.pushElement("p", `${binaryNum} &rarr; ${newNum}`);
			return newNum;
		} else {
			return binaryNum;
		}
	}

	multiplicand = makeDecimalNumNBits(multiplicand, "multiplicand");
	multiplier = makeDecimalNumNBits(multiplier, "multiplier");

	const { answerInBinary, answerInDecimal } = doSeqMult(multiplicand, multiplier, htmlElementArray);

	return { htmlElements: htmlElementArray.innerArray, answerInBinary, answerInDecimal };
}

/* Computes the minimum data size (in bits) needed for the multiplication to be valid.
   The parameters should be the original multiplicand and multiplier entered
   by the user, in either BinaryNum or BigInt form. Returns an int. */
function computeMinAccurateDataSize(multiplicand, multiplier) {
	let minDataSize = 0;

	/* converting binary operands to BigInt and also considering their initial
	   length in the return value of this function */
	if (multiplicand instanceof BinaryNum) {
		minDataSize = Math.max(minDataSize, multiplicand.bitArr.length);
		multiplicand = convertBinToDec(multiplicand);
	}
	if (multiplier instanceof BinaryNum) {
		minDataSize = Math.max(minDataSize, multiplier.bitArr.length);
		multiplier = convertBinToDec(multiplier);
	}
	if (typeof multiplicand !== "bigint" || typeof multiplier !== "bigint") {
		throw TypeError("Operands must be BigInts or BinaryNums");
	}

	/* get absolute value of multiplicand because both multiplicand and
	   negative multiplicand are used in the process, but whichever
	   version is positive may need to be represented in one extra bit */
	multiplicand = absBigInt(multiplicand);
	minDataSize = Math.max(
		minDataSize,
		leastBitsNeededToRepresentDec(multiplicand),
		leastBitsNeededToRepresentDec(multiplier)
	);
	return minDataSize;
}

const form = document.getElementById("multiply-form");
const warningsDiv = document.getElementById("warnings-div");
const resultDiv = document.getElementById("result-div");
const answerSummary = document.getElementById("answer-summary");
const answerBinary = document.getElementById("answer-binary");
const answerDecimal = document.getElementById("answer-decimal");

function renderWarnings(warnings) {
	warningsDiv.replaceChildren();
	if (warnings.length === 0) {
		return;
	}

	const heading = document.createElement("h2");
	heading.textContent = "WARNING";
	warningsDiv.appendChild(heading);

	function appendHighlightedWarning(parent, text) {
		const importantText = /(cannot be represented|more bits|cut off|unexpected result|increase the data size|at least \d+ bits|only 1 bit|negative version of the multiplicand|cannot be represented properly)/gi;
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

	for (const warning of warnings) {
		const paragraph = document.createElement("p");
		appendHighlightedWarning(paragraph, warning);
		warningsDiv.appendChild(paragraph);
	}
}

form.addEventListener("submit", (event) => {
	event.preventDefault();
	
	const formData = new FormData(form);
	const formObj = Object.fromEntries(formData.entries());
	let multiplicand = formObj["multiplicand"];
	let multiplier = formObj["multiplier"];
	const dataSize = Number(formObj["data-size"]);
	const operandType = formObj["operand-type"];

	if (dataSize < 1) {
		alert("Error: Data size must be at least 1.");
		return;
	}

	if (operandType === "binary") {
		let operandBeingChecked;
		try {
			operandBeingChecked = "multiplicand";
			multiplicand = BinaryNum.fromString(multiplicand);
			operandBeingChecked = "multiplier";
			multiplier = BinaryNum.fromString(multiplier);
		} catch (error) {
			alert(`Error with ${operandBeingChecked}: ` + error.message);
			return;
		}
	} else {
		let operandBeingChecked;
		try {
			operandBeingChecked = "multiplicand";
			multiplicand = BigInt(multiplicand);
			operandBeingChecked = "multiplier";
			multiplier = BigInt(multiplier);
		} catch (error) {
			alert(`Error with ${operandBeingChecked}: Please enter a valid decimal integer.`);
			return;
		}
	}

	const minDataSize = Math.max(2, computeMinAccurateDataSize(multiplicand, multiplier));
	if (dataSize < minDataSize) {
		if (answerSummary) {
			answerSummary.hidden = true;
		}
		resultDiv.replaceChildren();
		renderWarnings([`The allocated data size is too small for these inputs. ` +
			`Increase it to at least ${minDataSize} bits before multiplying.`]);
		return;
	}

	const htmlElementArray = new HtmlElementArray();
	let answers;
	if (operandType === "binary") {
		answers = doSeqMultOnBinary(multiplicand, multiplier, dataSize, htmlElementArray);
	} else {
		answers = doSeqMultOnDecimal(multiplicand, multiplier, dataSize, htmlElementArray);
	}

	const warnings = htmlElementArray.warnings;
	const htmlElements = htmlElementArray.innerArray;
	
	// the answer summary beside the Multiply button is optional markup
	if (answerSummary && answerBinary && answerDecimal) {
		answerBinary.textContent = String(answers.answerInBinary);
		answerDecimal.textContent = String(answers.answerInDecimal);
		answerSummary.hidden = false;
	}

	renderWarnings(warnings);

	resultDiv.innerHTML = "";
	const heading = document.createElement("h2");
	heading.textContent = "Solution:";
	resultDiv.appendChild(heading);
	for (const htmlObj of htmlElements) {
		const { tag, content } = htmlObj;
		const elem = document.createElement(tag);
		if (htmlObj.className) {
			elem.className = htmlObj.className;
		}
		elem.innerHTML = content;
		resultDiv.appendChild(elem);
	}
});
