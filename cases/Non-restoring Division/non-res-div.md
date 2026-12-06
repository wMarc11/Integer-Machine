# Non-Restoring Division: Test Cases

## Normal cases

| # | Mode | Dividend | Divisor | Size | Expected | Actual
|---|---|---|---|---|---|---|
| N1 | d | 13 | 4 | 4 | Q `0011` (3), R `00001` (1) | 
| N2 | d | 100 | 7 | 8 | Q `00001110` (14), R `000000010` (2) |
| N3 | d | 15 | 5 | 4 | Q `0011` (3), R `00000` (0) |
| N4 | d | 7 | 2 | 3 | Q `011` (3), R `0001` (1) |
| N5 | b | 1101 | 100 | 4 | Q `0011`, R `00001` |
| N6 | b | 10110 | 101 | 5 | Q `00100` (4), R `000010` (2) |
| N7 | b | 11111111 | 1111 | 8 | Q `00010001` (17), R `000000000` |

## Special cases

| # | Mode | Dividend | Divisor | Size | Expected |
|---|---|---|---|---|---|
| S1 | d | 0 | 5 | 4 | Q `0000`, R `00000` |
| S2 | d | 3 | 7 | 4 | Q `0000`, R `00011` (dividend < divisor) |
| S3 | d | 9 | 1 | 4 | Q `1001` (9), R `00000` |
| S4 | d | 6 | 6 | 4 | Q `0001`, R `00000` |
| S5 | b | 1010 | 1010 | 4 | Q `0001`, R `00000` |
| S6 | b | 1111 | 1 | 4 | Q `1111` (15), R `00000` |
| S7 | b | 10000000 | 10 | 8 | Q `01000000` (64), R `000000000` |
| S8 | d | 5 | 16 | 4 | Q `0000`, R `00101` (divisor = 2^size) |
| S9 | b | 1111 | 10000 | 4 | Q `0000`, R `01111` |

## Edge cases: sizes and limits

| # | Mode | Dividend | Divisor | Size | Expected |
|---|---|---|---|---|---|
| E1 | d | 1 | 1 | 1 | Q `1`, R `00` |
| E2 | d | 0 | 1 | 1 | Q `0`, R `00` |
| E3 | d | 1 | 2 | 1 | Q `0`, R `01` |
| E4 | d | 255 | 1 | 8 | Q `11111111` (255), R `000000000` |
| E5 | d | 255 | 255 | 8 | Q `00000001`, R `000000000` |
| E6 | d | 255 | 16 | 8 | Q `00001111` (15), R `000001111` (15) |
| E7 | d | 5 | 2 | 16 | Q `0000000000000010`, R `00000000000000001` |
| E8 | d | 65535 | 255 | 16 | Q `0000000100000001` (257), R 0 |
| E9 | d | 18446744073709551615 | 3 | 64 | Q = 6148914691236517205 (`0101…01`), R 0 |

## Signed decimal cases

The quotient is negative when the signs differ. The remainder takes the sign of the dividend, and zero is never shown as negative.

| # | Dividend | Divisor | Size | Expected (signed) |
|---|---|---|---|---|
| G1 | -7 | 2 | 4 | Q `1101` = -3, R `11111` = -1 |
| G2 | 7 | -2 | 4 | Q `1101` = -3, R `00001` = 1 |
| G3 | -7 | -2 | 4 | Q `0011` = 3, R `11111` = -1 |
| G4 | -8 | 3 | 4 | Q `1110` = -2, R `11110` = -2 (-8 is the lowest allowed for size 4) |
| G5 | -6 | 3 | 4 | Q `1110` = -2, R `00000` = 0 |
| G6 | -1 | 1 | 4 | Q `1111` = -1, R `00000` = 0 |
| G7 | -1 | -1 | 4 | Q `0001` = 1, R `00000` = 0 |
| G8 | 0 | -5 | 4 | Q `0000` = 0, R `00000` = 0 |
| G9 | 8 | -16 | 4 | Q `0000` = 0, R `01000` = 8 |
| G10 | -8 | -16 | 4 | Q `0000` = 0, R `11000` = -8 |
| G11 | -100 | 7 | 8 | Q `11110010` = -14, R `111111110` = -2 |
| G12 | 100 | -7 | 8 | Q `11110010` = -14, R `000000010` = 2 |
| G13 | -100 | -7 | 8 | Q `00001110` = 14, R `111111110` = -2 |
| G14 | -128 | 1 | 8 | Q `10000000` = -128, R 0 |
| G15 | -128 | -1 | 8 | Q `10000000` shown as 128. This overflows an 8-bit signed value, so decide how you want it handled. |

## Input format variations

| # | Mode | Dividend | Divisor | Size | Expected |
|---|---|---|---|---|---|
| F1 | b | `1 101` | 100 | 4 | Q `0011`, R `00001` (spaces are stripped) |
| F2 | d | `1 3` | 4 | 4 | Q `0011`, R `00001` (read as 13) |
| F3 | b | `0001101` | 100 | 4 | "Dividend does not fit in 4 bits" |

## Invalid inputs

| # | Mode | Dividend | Divisor | Size | Expected (web port) | Node script |
|---|---|---|---|---|---|---|
| X1 | d | 5 | 0 | 4 | "Division by zero…" | same |
| X2 | b | 101 | 000 | 4 | "Division by zero…" | same |
| X3 | d | -9 | 3 | 4 | "The dividend -9 does not fit in 4 bits…" | same |
| X4 | d | 5 | -17 | 4 | "The divisor -17 does not fit in 5 bits…" | same |
| X5 | d | +5 / 3.5 / abc / (empty) | 2 | 4 | "Invalid decimal dividend…" | same |
| X6 | b | 102 / -101 / (empty) | 10 | 4 | "Invalid binary dividend…" | same |
| X7 | d | 256 | 3 | 8 | "dividend does not fit in 8 bits" | same |
| X8 | b | 10000 | 11 | 4 | "dividend does not fit in 4 bits" | same |
| X9 | d | 15 | 32 | 4 | "divisor does not fit in 5 bits" | same |
| X10 | d | 5 | 2 | 0 | "Data size must be a positive whole number" | "Please select a value that is no less than 1" |
| X11 | d | 5 | 2 | abc | same message | "Please enter a number" |

## Divisors above 2^size

| # | Mode | Dividend | Divisor | Size | Expected output | Actual output |
|---|---|---|---|---|---|---|
| D1 | d | 5 | 31 | 4 | Q `0000`, R `00101` | Q `1110`, R `10011` |
| D2 | d | 15 | 31 | 4 | Q `0000`, R `01111` | Q `1110`, R `11101` |
| D3 | b | 1111 | 11111 | 4 | Q `0000`, R `01111` | Q `1110`, R `11101` |

For divisors larger than 2^size, the algorithm often gives wrong results in both versions. The cause is that `M` is `size+1` bits wide, so its top bit gets read as a sign bit.
