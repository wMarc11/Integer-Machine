# Test Cases for Sequential Multiplier

## Normal cases

For these normal cases:

- If the operand type is binary, the multiplicand and multiplier have the same number of bits as the specified data size.  
- If the operand type is decimal, the multiplicand and multiplier can be converted to binary 2's complement within the number of bits specified by the data size.

| \# | Test case description | Multiplicand | Multiplier | Operand type | Data size (in bits) | Expected result | Result | Pass or Fail | Notes |
| :---- | :---- | ----: | ----: | :---- | ----: | :---- | :---- | :---- | :---- |
| N1 | Positive x positive (binary input) | 0011 | 0010 | Binary | 4 | 00000110 (decimal: 6\) | 00000110 (decimal: 6\) | P |  |
| N2 | Positive x negative (binary input) | 01100 | 11101 | Binary | 5 | 1111011100 (decimal: \-36) | 1111011100 (decimal: \-36) | P |  |
| N3 | Negative x positive (binary input) | 101111 | 000101 | Binary | 6 | 111110101011 (decimal: \-85) | 111110101011 (decimal: \-85) | P |  |
| N4 | Negative x negative (binary input) | 1001110 | 1111101 | Binary | 7 | 00000010010110 (decimal: 150\) | 00000010010110 (decimal: 150\) | P |  |
| N5 | Positive x positive (decimal input) | 2 | 6 | Decimal | 4 | 00001100 (decimal: 12\) | 00001100 (decimal: 12\) | P |  |
| N6 | Positive x negative (decimal input) | 7 | \-9 | Decimal | 5 | 1111000001 (decimal: \-63) | 1111000001 (decimal: \-63) | P |  |
| N7 | Negative x positive (decimal input) | \-20 | 3 | Decimal | 6 | 111111000100 (decimal: \-60) | 111111000100 (decimal: \-60) | P |  |
| N8 | Negative x negative (decimal input) | \-32 | \-4 | Decimal | 7 | 00000010000000 (decimal: 128\) | 00000010000000 (decimal: 128\) | P |  |

## Special cases

| \# | Test case description | Multiplicand | Multiplier | Operand type | Data size (in bits) | Expected result | Result | Pass or Fail | Notes |
| :---- | :---- | ----: | ----: | :---- | ----: | :---- | :---- | :---- | :---- |
| S1 | Multiplicand is 0 | 00000 | 00111 | Binary | 5 | 0000000000 (decimal: 0\) | 0000000000 (decimal: 0\) | P |  |
| S2 | Multiplier is 0 | 00111 | 00000 | Binary | 5 | 0000000000 (decimal: 0\) | 0000000000 (decimal: 0\) | P |  |
| S3 | Both multiplicand and multiplier are 0 | 00000 | 00000 | Binary | 5 | 0000000000 (decimal: 0\) | 0000000000 (decimal: 0\) | P |  |
| S4 | Binary input \- multiplicand has less bits than the specified data size | 110 | 00101 | Binary | 5 | 1111110110 (decimal: \-10) | 1111110110 (decimal: \-10) | P |  |
| S5 | Binary input \- multiplier has less bits than the specified data size | 00101 | 110 | Binary | 5 | 1111110110 (decimal: \-10) | 1111110110 (decimal: \-10) | P |  |
| S6 | Binary input \- both multiplier and multiplicand have less bits than the specified data size | 101 | 110 | Binary | 5 | 0000000110 (decimal: 6\) | 0000000110 (decimal: 6\) | P |  |
| S7 | Input that is more than 64 bits (binary input) | 11111110010011110101001001100011000100011101010111010111001001001101010110111010101010010111100010011000001110110110001101101001 | 11011101110000000001001011111000101001111000011001010101100001000100010101101101000001000100101111000001111101001001010000010100 | Binary | 128 | 0000000000111001111000110001101000101110011001001100011011100100110110011111101010100111110001100010011100000011100111011100011001110011001110000110000110111011110010011010000100000101000011000011010111101101100101111011111000100011001100000111100000110100 (decimal: 102277684957525351626082528291800747125362328520194099953804867858919880756\) | 0000000000111001111000110001101000101110011001001100011011100100110110011111101010100111110001100010011100000011100111011100011001110011001110000110000110111011110010011010000100000101000011000011010111101101100101111011111000100011001100000111100000110100 (decimal: 102277684957525351626082528291800747125362328520194099953804867858919880756\) | P |  |
| S8 | Input that is more than 64 bits (decimal input) | 3000000000000000000000000000000 | \-5000000000000000000000000000000 | Decimal | 128 | 1111111111111111111111111111111111111111111111111111011010101010010111001011010011000100100111011111011111111101111101001110010001100001001111100001111101100011010011100000110010000011010010000001000000000000000000000000000000000000000000000000000000000000 (decimal: \-15000000000000000000000000000000000000000000000000000000000000) | 1111111111111111111111111111111111111111111111111111011010101010010111001011010011000100100111011111011111111101111101001110010001100001001111100001111101100011010011100000110010000011010010000001000000000000000000000000000000000000000000000000000000000000 (decimal: \-15000000000000000000000000000000000000000000000000000000000000) | P |  |

## Edge cases

| \# | Test case description | Multiplicand | Multiplier | Operand type | Data size (in bits) | Expected result | Result | Pass or Fail | Notes |
| :---- | :---- | ----: | ----: | :---- | ----: | :---- | :---- | :---- | :---- |
| E1 | Multiplicand is the largest positive number that can be represented in the number of bits specified | 01111 | 00001 | Binary | 5 | 0000001111 (decimal: 15\) | 0000001111 (decimal: 15\) | P | If the multiplicand is set to the negative number with the highest magnitude that can be represented in the number of bits specified, the result will be invalid because its positive counterpart cannot be represented in that many bits (for example, you can represent \-128 in 8 bits, but not \+128). |
| E2 | Multiplier is the largest positive number that can be represented in the number of bits specified | 00001 | 01111 | Binary | 5 | 0000001111 (decimal: 15\) | 0000001111 (decimal: 15\) | P |  |
| E3 | Multiplier is the negative number with the largest magnitude that can be represented in the number of bits specified | 00001 | 10000 | Binary | 5 | 1111110000 (decimal: \-16) | 1111110000 (decimal: \-16) | P |  |
| E4 | Multiplicand and multiplier are the largest positive numbers that can be represented in the number of bits specified | 255 | 255 | Decimal | 9 | 001111111000000001 (decimal: 65025\) | 001111111000000001 (decimal: 65025\) | P |  |
| E5 | Multiplicand is the largest positive number that can be represented in the number of bits specified, and multiplier is the negative number with the highest magnitude that can be represented in the number of bits specified | 127 | \-128 | Decimal | 8 | 1100000010000000 (decimal: \-16256) | 1100000010000000 (decimal: \-16256) | P |  |

## Invalid inputs

| \# | Test case description | Multiplicand | Multiplier | Operand type | Data size (in bits) | Expected result | Result | Pass or Fail | Notes |
| :---- | :---- | ----: | ----: | :---- | ----: | :---- | :---- | :---- | :---- |
| X1 | Multiplicand can be represented within the number of bits specified, but its 2's complement cannot | \-16 | 5 | Decimal | 5 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P | \-16 can be represented in 5 bits (10000), but \+16 cannot be represented in 5 bits. That makes this invalid because you would not get a valid answer when subtracting the multiplicand if you limit the operands to only 5 bits. |
| X2 | Binary input \- multiplicand is more bits than the specified data size | 010000 | 00001 | Binary | 5 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P |  |
| X3 | Binary input \- multiplier is more bits than the specified data size | 00001 | 101111 | Binary | 5 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P |  |
| X4 | Binary input \- both multiplier and multiplicand are more bits than the specified data size | 010000 | 101111 | Binary | 5 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P |  |
| X5 | Decimal input \- multiplicand cannot be represented within the number of bits specified | 16 | 1 | Decimal | 5 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P |  |
| X6 | Decimal input \- multiplier cannot be represented within the number of bits specified | 1 | 16 | Decimal | 5 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P |  |
| X7 | Decimal input \- both multiplier and multiplicand cannot be represented within the number of bits specified | 16 | 16 | Decimal | 5 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P |  |
| X8 | Trying to input something that isn't a number | \-e- | 1 | Decimal | 5 | Invalid input | Invalid input, saying "Please enter a number." | P |  |
| X9 | Trying to input a number less than 2 for data size | 0 | 0 | Decimal | 1 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P |  |
| X10 | For binary input, trying to input a number that isn't in binary | 01012 | 00001 | Binary | 5 | Invalid input | Invalid input, alerting "Error with multiplicand: Input is not a binary string." | P |  |
| X11 | For binary input, trying to input a binary number with a negative sign | \-0001 | 00001 | Binary | 5 | Invalid input | Invalid input, alerting "Error with multiplicand: Input is not a binary string." | P | Negative numbers are expected to be inputted as 2's complement. |
| X12 | Trying to input a number using scientific notation | 1e3 | 1 | Decimal | 5 | Invalid input | Invalid input, alerting "Error with multiplicand: Please enter a valid decimal integer." | P |  |
| X13 | Trying to input a number that isn't an integer | 1.5 | 1 | Decimal | 5 | Invalid input | Invalid input, saying "Please enter a valid value." | P |  |
| X14 | Trying to leave an input blank | (no input) | 1 | Decimal | 5 | Invalid input | Invalid input, saying "Please fill out this field." | P |  |

&nbsp;