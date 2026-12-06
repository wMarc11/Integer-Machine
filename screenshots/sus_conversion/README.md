
## Test Cases

### Input Validation

| Test Case | Decimal | Data Size | Expected Result | Result | Pass/Fail |
|---|---|---|---|---|---|
| #1 Data size below 2 | 1 | 1 | Warning that this is not accepted | The data size must be a whole number of at least 2. | P |
| #2 Non-number inputs | a | a | Fields should not allow them | The fields are empty | P |
| #3 Non-whole number | 5.0 | 8 | Warning that only whole numbers are accepted | Warning says it only accepts whole numbers | P |
| #4 Exponent notation | 1e7 | 8 | Warning that only whole numbers are accepted | Warning says it only accepts whole numbers | P |

### Normal Test Cases (With Some Edge Cases)

| Test Case | Decimal | Data Size | Unsigned | Sign-magnitude | One's Complement | Two's Complement | Pass/Fail |
|---|---|---|---|---|---|---|---|
| #5a | 5 | 8 | 00000101 | 00000101 | 00000101 | 00000101 | P |
| #5b | 0 | 64 | 64 zeros | 64 zeros | 64 zeros | 64 zeros | P |
| #5c Negative, no unsigned | -1 | 4 | N/A | 1001 | 1110 | 1111 | P |
| #5d Negative, no unsigned | -5 | 8 | N/A | 10000101 | 11111010 | 11111011 | P |
| #5e Size bigger than 64 | 100 | 128 | 121 zeros + 1100100 | 121 zeros + 1100100 | 121 zeros + 1100100 | 121 zeros + 1100100 | P |
| #5f | 7 | 4 | 0111 | 0111 | 0111 | 0111 | P |
| #5g Unsigned only | 8 | 4 | 1000 | N/A | N/A | N/A | P |
| #5h Unsigned only | 15 | 4 | 1111 | N/A | N/A | N/A | P |
| #5i Two's complement only | -8 | 4 | N/A | N/A | N/A | 1000 | |
| #5j | -1 | 64 | N/A | 1 + 62 zeros + 1 | 63 ones + 0 | 64 ones | P |
| #5k Negative, size bigger than 64 | -100 | 128 | N/A | 1 + 120 zeros + 1100100 | 121 ones + 0011011 | 121 ones + 0011100 | P |

### Full Edge Cases

| Test Case | Decimal | Data Size | Expected Result | Result | Pass/Fail |
|---|---|---|---|---|---|
| #6a | -9 | 4 | Warning that all 4 cannot be represented | Gives a warning that all 4 cannot be represented | P |
| #6b | 16 | 4 | Warning that all 4 cannot be represented | Gives a warning that all 4 cannot be represented | P |
