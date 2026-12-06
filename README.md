# Case Project #2: Computing Machine  |  Machine 1 (Integer Machine)

> **Deployment:** [integer-machine.vercel.app](https://integer-machine.vercel.app)  
> **Video Walkthrough:** [youtu.be/jXFsY_TT4_s](https://youtu.be/jXFsY_TT4_s)  

## Members

1. Bien Aouien C. Miranda
2. Christian D. Gendrano
3. Darryl Matthew D. Esguerra
4. Marc Adrian V. Bobadilla
5. Jehann Cedrick H. Abar

## Specifications

### Machine 1: Integer Machine

**Process:** Integer arithmetic and conversion.

#### 1. Convert decimal to unsigned and signed binary

- **Input:** A decimal number.
- **Input:** Data size (ranging from 2 bits to 64 bits and beyond).
- **Output:** Both unsigned and signed binary representations (must include error checking for out-of-bounds values).

#### 2. Perform multiplication (sequential circuit binary multiplier), and division (non-restoring)

- **Input:** Operands in either decimal (which must be converted to binary internally) or binary format.
- **Input:** Data size (in bits).
- **Output:** The step-by-step solution and the final result

## Screenshots

Test cases for the integer machine can be found below. Click a test case hyperlink to open its screenshot.

### 1. Decimal to Unsigned and Signed Binary

Full test log with expected and actual results: [screenshots/sus_conversion/](screenshots/sus_conversion/)

**Input validation**

- [#1](screenshots/sus_conversion/TestCase%231.png): Data size below 2
- [#2](screenshots/sus_conversion/TestCase%232.png): Non-number inputs
- [#3](screenshots/sus_conversion/TestCase%233.png): Non-whole number
- [#4](screenshots/sus_conversion/TestCase%234.png): Exponent notation

**Normal cases**

- [#5a](screenshots/sus_conversion/TestCase%235a.png): 5, 8-bit
- [#5b](screenshots/sus_conversion/TestCase%235b.png): 0, 64-bit
- [#5c](screenshots/sus_conversion/TestCase%235c.png): −1, 4-bit (no unsigned)
- [#5d](screenshots/sus_conversion/TestCase%235d.png): −5, 8-bit (no unsigned)
- [#5e](screenshots/sus_conversion/TestCase%235e.png): 100, 128-bit
- [#5f](screenshots/sus_conversion/TestCase%235f.png): 7, 4-bit
- [#5g](screenshots/sus_conversion/TestCase%235g.png): 8, 4-bit (unsigned only)
- [#5h](screenshots/sus_conversion/TestCase%235h.png): 15, 4-bit (unsigned only)
- [#5i](screenshots/sus_conversion/TestCase%235i.png): −8, 4-bit (two's complement only)
- [#5j](screenshots/sus_conversion/TestCase%235j.png): −1, 64-bit
- [#5k](screenshots/sus_conversion/TestCase%235k.png): −100, 128-bit

**Out-of-range cases**

- [#6a](screenshots/sus_conversion/TestCases%236a.png): −9 in 4 bits
- [#6b](screenshots/sus_conversion/TestCase%236b.png): 16 in 4 bits

### 2. Sequential Circuit Binary Multiplier

Full test log with expected and actual results: [screenshots/seq_multiplication/](screenshots/seq_multiplication/)

**Normal cases**

- [N1](screenshots/seq_multiplication/N1.png): Positive × positive (binary)
- [N2](screenshots/seq_multiplication/N2.png): Positive × negative (binary)
- [N3](screenshots/seq_multiplication/N3.png): Negative × positive (binary)
- [N4](screenshots/seq_multiplication/N4.png): Negative × negative (binary)
- [N5](screenshots/seq_multiplication/N5.png): Positive × positive (decimal)
- [N6](screenshots/seq_multiplication/N6.png): Positive × negative (decimal)
- [N7](screenshots/seq_multiplication/N7.png): Negative × positive (decimal)
- [N8](screenshots/seq_multiplication/N8.png): Negative × negative (decimal)

**Special cases**

- [S1](screenshots/seq_multiplication/S1.png): Multiplicand is 0
- [S2](screenshots/seq_multiplication/S2.png): Multiplier is 0
- [S3](screenshots/seq_multiplication/S3.png): Both operands are 0
- [S4](screenshots/seq_multiplication/S4.png): Multiplicand shorter than data size
- [S5](screenshots/seq_multiplication/S5.png): Multiplier shorter than data size
- [S6](screenshots/seq_multiplication/S6.png): Both operands shorter than data size
- [S7](screenshots/seq_multiplication/S7.png): 128-bit binary input
- [S8](screenshots/seq_multiplication/S8.png): 128-bit decimal input

**Edge cases**

- [E1](screenshots/seq_multiplication/E1.png): Largest positive multiplicand
- [E2](screenshots/seq_multiplication/E2.png): Largest positive multiplier
- [E3](screenshots/seq_multiplication/E3.png): Most negative multiplier
- [E4](screenshots/seq_multiplication/E4.png): Largest positive × largest positive
- [E5](screenshots/seq_multiplication/E5.png): Largest positive × most negative

**Invalid inputs**

- [X1](screenshots/seq_multiplication/X1.png): −16 in 5 bits (+16 doesn't fit)
- [X2](screenshots/seq_multiplication/X2.png): Multiplicand longer than data size
- [X3](screenshots/seq_multiplication/X3.png): Multiplier longer than data size
- [X4](screenshots/seq_multiplication/X4.png): Both operands longer than data size
- [X5](screenshots/seq_multiplication/X5.png): Multiplicand out of range (decimal)
- [X6](screenshots/seq_multiplication/X6.png): Multiplier out of range (decimal)
- [X7](screenshots/seq_multiplication/X7.png): Both operands out of range (decimal)
- [X8](screenshots/seq_multiplication/X8.png): Not a number
- [X9](screenshots/seq_multiplication/X9.png): Data size below 2
- [X10](screenshots/seq_multiplication/X10.png): Non-binary digit
- [X11](screenshots/seq_multiplication/X11.png): Negative sign in binary input
- [X12](screenshots/seq_multiplication/X12.png): Scientific notation
- [X13](screenshots/seq_multiplication/X13.png): Non-integer
- [X14](screenshots/seq_multiplication/X14.png): Blank input

### 3. Non-Restoring Division

Full test log with expected and actual results: [screenshots/nre_division/](screenshots/nre_division/)

**Normal cases**

- [N1](screenshots/nre_division/N1.png): 13 ÷ 4, 4-bit
- [N2](screenshots/nre_division/N2.png): 100 ÷ 7, 8-bit
- [N3](screenshots/nre_division/N3.png): 15 ÷ 5, 4-bit
- [N4](screenshots/nre_division/N4.png): 7 ÷ 2, 3-bit
- [N5](screenshots/nre_division/N5.png): 1101 ÷ 100, binary 4-bit
- [N6](screenshots/nre_division/N6.png): 10110 ÷ 101, binary 5-bit
- [N7](screenshots/nre_division/N7.png): 11111111 ÷ 1111, binary 8-bit

**Special cases**

- [S1](screenshots/nre_division/S1.png): Dividend is 0
- [S2](screenshots/nre_division/S2.png): Dividend smaller than divisor
- [S3](screenshots/nre_division/S3.png): Divide by 1
- [S4](screenshots/nre_division/S4.png): Equal operands
- [S5](screenshots/nre_division/S5.png): Equal operands (binary)
- [S6](screenshots/nre_division/S6.png): Divide by 1 (binary)
- [S7](screenshots/nre_division/S7.png): 10000000 ÷ 10, binary 8-bit
- [S8](screenshots/nre_division/S8.png): Divisor = 2^size (rejected)
- [S9](screenshots/nre_division/S9.png): Divisor = 2^size, binary (rejected)

**Edge cases: sizes and limits**

- [E1](screenshots/nre_division/E1.png): 1-bit size
- [E2](screenshots/nre_division/E2.png): 1-bit size, dividend 0
- [E3](screenshots/nre_division/E3.png): 1-bit size, divisor too large
- [E4](screenshots/nre_division/E4.png): Largest 8-bit dividend ÷ 1
- [E5](screenshots/nre_division/E5.png): Largest ÷ largest, 8-bit
- [E6](screenshots/nre_division/E6.png): 255 ÷ 16, 8-bit
- [E7](screenshots/nre_division/E7.png): 16-bit size
- [E8](screenshots/nre_division/E8.png): 65535 ÷ 255, 16-bit
- [E9](screenshots/nre_division/E9.png): Largest 64-bit dividend ÷ 3

**Signed decimal cases**

- [G1](screenshots/nre_division/G1.png): −7 ÷ 2
- [G2](screenshots/nre_division/G2.png): 7 ÷ −2
- [G3](screenshots/nre_division/G3.png): −7 ÷ −2
- [G4](screenshots/nre_division/G4.png): −8 ÷ 3 (lowest 4-bit dividend)
- [G5](screenshots/nre_division/G5.png): −6 ÷ 3 (zero remainder)
- [G6](screenshots/nre_division/G6.png): −1 ÷ 1
- [G7](screenshots/nre_division/G7.png): −1 ÷ −1
- [G8](screenshots/nre_division/G8.png): 0 ÷ −5
- [G9](screenshots/nre_division/G9.png): 8 ÷ −16 (rejected)
- [G10](screenshots/nre_division/G10.png): −8 ÷ −16 (rejected)
- [G11](screenshots/nre_division/G11.png): −100 ÷ 7
- [G12](screenshots/nre_division/G12.png): 100 ÷ −7
- [G13](screenshots/nre_division/G13.png): −100 ÷ −7
- [G14](screenshots/nre_division/G14.png): −128 ÷ 1
- [G15](screenshots/nre_division/G15.png): −128 ÷ −1

**Input format variations**

- [F1](screenshots/nre_division/F1.png): Spaces in binary input
- [F2](screenshots/nre_division/F2.png): Spaces in decimal input
- [F3](screenshots/nre_division/F3.png): Leading zeros past data size

**Invalid inputs**

- [X1](screenshots/nre_division/X1.png): Divide by zero (decimal)
- [X2](screenshots/nre_division/X2.png): Divide by zero (binary)
- [X3](screenshots/nre_division/X3.png): Dividend below range
- [X4](screenshots/nre_division/X4.png): Divisor below range
- [X5](screenshots/nre_division/X5.png): Invalid decimal input
- [X6](screenshots/nre_division/X6.png): Invalid binary input
- [X7](screenshots/nre_division/X7.png): Dividend too large (decimal)
- [X8](screenshots/nre_division/X8.png): Dividend too large (binary)
- [X9](screenshots/nre_division/X9.png): Divisor too large
- [X10](screenshots/nre_division/X10.png): Data size 0
- [X11](screenshots/nre_division/X11.png): Non-number data size

**Divisors above 2^size**

- [D1](screenshots/nre_division/D1.png): 5 ÷ 31, 4-bit
- [D2](screenshots/nre_division/D2.png): 15 ÷ 31, 4-bit
- [D3](screenshots/nre_division/D3.png): 1111 ÷ 11111, binary 4-bit
