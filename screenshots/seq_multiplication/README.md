# Test Cases for Sequential Multiplier

## Normal cases

For these normal cases:

- If the operand type is binary, the multiplicand and multiplier have the same number of bits as the specified data size.  
- If the operand type is decimal, the multiplicand and multiplier can be converted to binary 2's complement within the number of bits specified by the data size.

| \# | Test case description | Multiplicand | Multiplier | Operand type | Data size (in bits) | Expected result | Result | Pass or Fail | Notes |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| [N1](N1.png) | Positive x positive (binary input) | 0011 | 0010 | Binary | 4 | 00000110 (decimal: 6\) | 00000110 (decimal: 6\) | P |  |
| [N2](N2.png) | Positive x negative (binary input) | 01100 | 11101 | Binary | 5 | 1111011100 (decimal: \-36) | 1111011100 (decimal: \-36) | P |  |
| [N3](N3.png) | Negative x positive (binary input) | 101111 | 000101 | Binary | 6 | 111110101011 (decimal: \-85) | 111110101011 (decimal: \-85) | P |  |
| [N4](N4.png) | Negative x negative (binary input) | 1001110 | 1111101 | Binary | 7 | 00000010010110 (decimal: 150\) | 00000010010110 (decimal: 150\) | P |  |
| [N5](N5.png) | Positive x positive (decimal input) | 2 | 6 | Decimal | 4 | 00001100 (decimal: 12\) | 00001100 (decimal: 12\) | P |  |
| [N6](N6.png) | Positive x negative (decimal input) | 7 | \-9 | Decimal | 5 | 1111000001 (decimal: \-63) | 1111000001 (decimal: \-63) | P |  |
| [N7](N7.png) | Negative x positive (decimal input) | \-20 | 3 | Decimal | 6 | 111111000100 (decimal: \-60) | 111111000100 (decimal: \-60) | P |  |
| [N8](N8.png) | Negative x negative (decimal input) | \-32 | \-4 | Decimal | 7 | 00000010000000 (decimal: 128\) | 00000010000000 (decimal: 128\) | P |  |

## Special cases

Note: Some numbers in the table below have spaces between digits. These spaces are purely there for formatting reasons, and in the actual tests, there are no spaces.

| \# | Test case description | Multiplicand | Multiplier | Operand type | Data size (in bits) | Expected result | Result | Pass or Fail | Notes |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| [S1](S1.png) | Multiplicand is 0 | 00000 | 00111 | Binary | 5 | 0000000000 (decimal: 0\) | 0000000000 (decimal: 0\) | P |  |
| [S2](S2.png) | Multiplier is 0 | 00111 | 00000 | Binary | 5 | 0000000000 (decimal: 0\) | 0000000000 (decimal: 0\) | P |  |
| [S3](S3.png) | Both multiplicand and multiplier are 0 | 00000 | 00000 | Binary | 5 | 0000000000 (decimal: 0\) | 0000000000 (decimal: 0\) | P |  |
| [S4](S4.png) | Binary input \- multiplicand has less bits than the specified data size | 110 | 00101 | Binary | 5 | 1111110110 (decimal: \-10) | 1111110110 (decimal: \-10) | P |  |
| [S5](S5.png) | Binary input \- multiplier has less bits than the specified data size | 00101 | 110 | Binary | 5 | 1111110110 (decimal: \-10) | 1111110110 (decimal: \-10) | P |  |
| [S6](S6.png) | Binary input \- both multiplier and multiplicand have less bits than the specified data size | 101 | 110 | Binary | 5 | 0000000110 (decimal: 6\) | 0000000110 (decimal: 6\) | P |  |
| [S7](S7.png) | Input that is more than 64 bits (binary input) | 1111111001001111 0101001001100011 0001000111010101 1101011100100100 1101010110111010 1010100101111000 1001100000111011 0110001101101001 | 1101110111000000 0001001011111000 1010011110000110 0101010110000100 0100010101101101 0000010001001011 1100000111110100 1001010000010100 | Binary | 128 | 0000000000111001 1110001100011010 0010111001100100 1100011011100100 1101100111111010 1010011111000110 0010011100000011 1001110111000110 0111001100111000 0110000110111011 1100100110100001 0000010100001100 0011010111101101 1001011110111110 0010001100110000 0111100000110100 (decimal: 10227768495 7525351626082528 2918007471253623 2852019409995380 4867858919880756\) | 0000000000111001 1110001100011010 0010111001100100 1100011011100100 1101100111111010 1010011111000110 0010011100000011 1001110111000110 0111001100111000 0110000110111011 1100100110100001 0000010100001100 0011010111101101 1001011110111110 0010001100110000 0111100000110100 (decimal: 10227768495 7525351626082528 2918007471253623 2852019409995380 4867858919880756\) | P |  |
| [S8](S8.png) | Input that is more than 64 bits (decimal input) | 300000000000000 0000000000000000 | \-500000000000000 0000000000000000 | Decimal | 128 | 1111111111111111 1111111111111111 1111111111111111 1111011010101010 0101110010110100 1100010010011101 1111011111111101 1111010011100100 0110000100111110 0001111101100011 0100111000001100 1000001101001000 0001000000000000 0000000000000000 0000000000000000 0000000000000000 (decimal: \-15000000000000 0000000000000000 0000000000000000 0000000000000000) | 1111111111111111 1111111111111111 1111111111111111 1111011010101010 0101110010110100 1100010010011101 1111011111111101 1111010011100100 0110000100111110 0001111101100011 0100111000001100 1000001101001000 0001000000000000 0000000000000000 0000000000000000 0000000000000000 (decimal: \-15000000000000 0000000000000000 0000000000000000 0000000000000000) | P |  |

## Edge cases

| \# | Test case description | Multiplicand | Multiplier | Operand type | Data size (in bits) | Expected result | Result | Pass or Fail | Notes |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| [E1](E1.png) | Multiplicand is the largest positive number that can be represented in the number of bits specified | 01111 | 00001 | Binary | 5 | 0000001111 (decimal: 15\) | 0000001111 (decimal: 15\) | P | If the multiplicand is set to the negative number with the highest magnitude that can be represented in the number of bits specified, the result will be invalid because its positive counterpart cannot be represented in that many bits (for example, you can represent \-128 in 8 bits, but not \+128). |
| [E2](E2.png) | Multiplier is the largest positive number that can be represented in the number of bits specified | 00001 | 01111 | Binary | 5 | 0000001111 (decimal: 15\) | 0000001111 (decimal: 15\) | P |  |
| [E3](E3.png) | Multiplier is the negative number with the largest magnitude that can be represented in the number of bits specified | 00001 | 10000 | Binary | 5 | 1111110000 (decimal: \-16) | 1111110000 (decimal: \-16) | P |  |
| [E4](E4.png) | Multiplicand and multiplier are the largest positive numbers that can be represented in the number of bits specified | 255 | 255 | Decimal | 9 | 001111111000000001 (decimal: 65025\) | 001111111000000001 (decimal: 65025\) | P |  |
| [E5](E5.png) | Multiplicand is the largest positive number that can be represented in the number of bits specified, and multiplier is the negative number with the highest magnitude that can be represented in the number of bits specified | 127 | \-128 | Decimal | 8 | 1100000010000000 (decimal: \-16256) | 1100000010000000 (decimal: \-16256) | P |  |

## Invalid inputs

| \# | Test case description | Multiplicand | Multiplier | Operand type | Data size (in bits) | Expected result | Result | Pass or Fail | Notes |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| [X1](X1.png) | Multiplicand can be represented within the number of bits specified, but its 2's complement cannot | \-16 | 5 | Decimal | 5 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P | \-16 can be represented in 5 bits (10000), but \+16 cannot be represented in 5 bits. That makes this invalid because you would not get a valid answer when subtracting the multiplicand if you limit the operands to only 5 bits. |
| [X2](X2.png) | Binary input \- multiplicand is more bits than the specified data size | 010000 | 00001 | Binary | 5 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P |  |
| [X3](X3.png) | Binary input \- multiplier is more bits than the specified data size | 00001 | 101111 | Binary | 5 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P |  |
| [X4](X4.png) | Binary input \- both multiplier and multiplicand are more bits than the specified data size | 010000 | 101111 | Binary | 5 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P |  |
| [X5](X5.png) | Decimal input \- multiplicand cannot be represented within the number of bits specified | 16 | 1 | Decimal | 5 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P |  |
| [X6](X6.png) | Decimal input \- multiplier cannot be represented within the number of bits specified | 1 | 16 | Decimal | 5 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P |  |
| [X7](X7.png) | Decimal input \- both multiplier and multiplicand cannot be represented within the number of bits specified | 16 | 16 | Decimal | 5 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P |  |
| [X8](X8.png) | Trying to input something that isn't a number | \-e- | 1 | Decimal | 5 | Invalid input | Invalid input, saying "Please enter a number." | P |  |
| [X9](X9.png) | Trying to input a number less than 2 for data size | 0 | 0 | Decimal | 1 | Invalid input | Invalid input, with error message saying "The allocated data size is too small for these inputs." | P |  |
| [X10](X10.png) | For binary input, trying to input a number that isn't in binary | 01012 | 00001 | Binary | 5 | Invalid input | Invalid input, alerting "Error with multiplicand: Input is not a binary string." | P |  |
| [X11](X11.png) | For binary input, trying to input a binary number with a negative sign | \-0001 | 00001 | Binary | 5 | Invalid input | Invalid input, alerting "Error with multiplicand: Input is not a binary string." | P | Negative numbers are expected to be inputted as 2's complement. |
| [X12](X12.png) | Trying to input a number using scientific notation | 1e3 | 1 | Decimal | 5 | Invalid input | Invalid input, alerting "Error with multiplicand: Please enter a valid decimal integer." | P |  |
| [X13](X13.png) | Trying to input a number that isn't an integer | 1.5 | 1 | Decimal | 5 | Invalid input | Invalid input, saying "Please enter a valid value." | P |  |
| [X14](X14.png) | Trying to leave an input blank | (no input) | 1 | Decimal | 5 | Invalid input | Invalid input, saying "Please fill out this field." | P |  |
