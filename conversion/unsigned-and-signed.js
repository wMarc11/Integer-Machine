
function absBigInt(num) {
	return num < 0n ? -num : num;
}

function withinRange(decimal, maxValue, minValue) {
	return decimal <= maxValue && decimal >= minValue;
}

/*
	These are functions that will tell us if the given decimal 
	can be represented through their corresponding representations
*/
function canBeRepresentedAsOnesComplement(decimal, dataSize) {
	const maxValue = 2n ** BigInt(dataSize - 1) - 1n;
	return withinRange(decimal, maxValue, -maxValue);
}

function canBeRepresentedAsSignAndMagnitude(decimal, dataSize) {
	return canBeRepresentedAsOnesComplement(decimal, dataSize)
}

function canBeRepresentedAsTwosComplement(decimal, dataSize) {
	const maxValue = 2n ** BigInt(dataSize - 1) - 1n;
	return withinRange(decimal, maxValue, -(maxValue + 1n));
}

function canBeRepresentedAsUnsigned(decimal, dataSize) {
	return withinRange(decimal, 2n ** BigInt(dataSize) - 1n, 0n);
}

// This function does repeated division by dividing the value by 2 until it reaches zero. 
// It appends the resulting remander to the bit string and returns the final string.
function doRepeatedDivision(value) {
	if (value === 0n) 
		return "0";
	let bits = "";
	while (value > 0n) {
		bits = String(value % 2n) + bits; 
		value = value / 2n;
	}
	return bits;
}

// This function turns a decimal to its binary equivalent whilst also 
// padding it to its appropriate bit size and it returns a string
function toBinary(value, width) {
	return doRepeatedDivision(value).padStart(width, "0");
}

function invertBits(bits) {
  return [...bits].map((b) => (b === "0" ? "1" : "0")).join("");
}

/*
	These are functions that will convert the decimal to its corresponding representation
*/
function convertToUnsigned(decimal, dataSize) {
	return toBinary(decimal, dataSize);
}

function convertToSignAndMagnitude(decimal, dataSize) {
	const sign = decimal < 0n ? "1" : "0";
	return sign + toBinary(absBigInt(decimal), dataSize - 1);
}

function convertToOnesComplement(decimal, dataSize) {
	if (decimal >= 0n) 
		return toBinary(decimal, dataSize);
	return invertBits(toBinary(absBigInt(decimal), dataSize));
}

function convertToTwosComplement(decimal, dataSize) {
	if (decimal >= 0n) 
		return toBinary(decimal, dataSize);
	return toBinary(decimal + (1n << BigInt(dataSize)), dataSize);
}

const form = document.getElementById("conversion-form");
const warningsDiv = document.getElementById("warnings-div");
const resultDiv = document.getElementById("result-div");

function appendHighlightedWarning(parent, text) {
	const importantText = /(must be a whole number|at least \d+|cannot be represented|whole number)/gi;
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

function render(results, warnings) {
	warningsDiv.replaceChildren(
		...warnings.map((w) => {
			const p = document.createElement("p");
			appendHighlightedWarning(p, w);
			return p;
		})
	);
	resultDiv.replaceChildren(
		...results.map(({ label, bits }) => {
			const p = document.createElement("p");
			p.textContent = `${label}: ${bits}`;
			return p;
		})
	);
}

form.addEventListener("submit", (event) => {
  	event.preventDefault();

  	const formData = new FormData(form);
  	const decimalStr = String(formData.get("decimal")).trim();
  	const sizeStr = String(formData.get("data-size")).trim();

  	const warnings = [];
  	const results = [];

  	// Check if the number is above 2 first
  	if (Number(sizeStr) < 2) {
    	warnings.push("The data size must be a whole number of at least 2.");
  	}

	// Check if it is a whole number as stuff like 5.0 is still accepted
	if (!/^-?\d+$/.test(decimalStr)) {
		warnings.push("The decimal must be a whole number.");
	}

  	if (warnings.length > 0) {
    	render(results, warnings);
    	return;
  	}

  	const decimal = BigInt(decimalStr);
  	const dataSize = Number(sizeStr);

  	const representations = [
		["Unsigned", canBeRepresentedAsUnsigned, convertToUnsigned],
		["Sign and magnitude", canBeRepresentedAsSignAndMagnitude, convertToSignAndMagnitude],
		["One's complement", canBeRepresentedAsOnesComplement, convertToOnesComplement],
		["Two's complement", canBeRepresentedAsTwosComplement, convertToTwosComplement],
	];

	for (const [label, canRepresent, convert] of representations) {
		if (canRepresent(decimal, dataSize)) {
			results.push({ label, bits: convert(decimal, dataSize) });
		} else {
			warnings.push(`${decimal} cannot be represented as ${label.toLowerCase()} in ${dataSize} bits.`);
		}
	}

	render(results, warnings);
});
