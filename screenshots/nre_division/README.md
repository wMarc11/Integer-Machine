# Non-Restoring Division: Test Cases

## Normal cases

| # | Mode | Dividend | Divisor | Size | Expected | Actual | Pass/Fail |
|---|---|---|---|---|---|---|---|
| [N1](N1.png) | d | 13 | 4 | 4 | Q `0011` (3), R `00001` (1) | Q `0011` (3), R `00001` (1) | P |
| [N2](N2.png) | d | 100 | 7 | 8 | Q `00001110` (14), R `000000010` (2) | Q `00001110` (14), R `000000010` (2) | P |
| [N3](N3.png) | d | 15 | 5 | 4 | Q `0011` (3), R `00000` (0) | Q `0011` (3), R `00000` (0) | P |
| [N4](N4.png) | d | 7 | 2 | 3 | Q `011` (3), R `0001` (1) | Q `011` (3), R `0001` (1) | P |
| [N5](N5.png) | b | 1101 | 100 | 4 | Q `0011`, R `00001` | Q `0011`, R `00001` | P |
| [N6](N6.png) | b | 10110 | 101 | 5 | Q `00100` (4), R `000010` (2) | Q `00100` (4), R `000010` (2) | P |
| [N7](N7.png) | b | 11111111 | 1111 | 8 | Q `00010001` (17), R `000000000` | Q `00010001` (17), R `000000000` | P |

## Special cases

| # | Mode | Dividend | Divisor | Size | Expected | Actual | Pass/Fail |
|---|---|---|---|---|---|---|---|
| [S1](S1.png) | d | 0 | 5 | 4 | Q `0000`, R `00000` | Q `0000`, R `00000` | P |
| [S2](S2.png) | d | 3 | 7 | 4 | Q `0000`, R `00011` (dividend < divisor) | Q `0000`, R `00011` | P |
| [S3](S3.png) | d | 9 | 1 | 4 | Q `1001` (9), R `00000` | Q `1001` (9), R `00000` | P |
| [S4](S4.png) | d | 6 | 6 | 4 | Q `0001`, R `00000` | Q `0001`, R `00000` | P |
| [S5](S5.png) | b | 1010 | 1010 | 4 | Q `0001`, R `00000` | Q `0001`, R `00000` | P |
| [S6](S6.png) | b | 1111 | 1 | 4 | Q `1111` (15), R `00000` | Q `1111` (15), R `00000` | P |
| [S7](S7.png) | b | 10000000 | 10 | 8 | Q `01000000` (64), R `000000000` | Q `01000000` (64), R `000000000` | P |
| [S8](S8.png) | d | 5 | 16 | 4 | "The divisor 16 is too large..." (divisor = 2^size) | same | P |
| [S9](S9.png) | b | 1111 | 10000 | 4 | "The divisor 16 is too large..." | same | P |

## Edge cases: sizes and limits

| # | Mode | Dividend | Divisor | Size | Expected | Actual | Pass/Fail |
|---|---|---|---|---|---|---|---|
| [E1](E1.png) | d | 1 | 1 | 1 | Q `1`, R `00` | Q `1`, R `00` | P |
| [E2](E2.png) | d | 0 | 1 | 1 | Q `0`, R `00` | Q `0`, R `00` | P |
| [E3](E3.png) | d | 1 | 2 | 1 | "The divisor 2 is too large..." | same | P |
| [E4](E4.png) | d | 255 | 1 | 8 | Q `11111111` (255), R `000000000` | Q `11111111` (255), R `000000000` | P |
| [E5](E5.png) | d | 255 | 255 | 8 | Q `00000001`, R `000000000` | Q `00000001`, R `000000000` | P |
| [E6](E6.png) | d | 255 | 16 | 8 | Q `00001111` (15), R `000001111` (15) | Q `00001111` (15), R `000001111` (15) | P |
| [E7](E7.png) | d | 5 | 2 | 16 | Q `0000000000000010`, R `00000000000000001` | Q `0000000000000010`, R `00000000000000001` | P |
| [E8](E8.png) | d | 65535 | 255 | 16 | Q `0000000100000001` (257), R 0 | Q `0000000100000001` (257), R 0 | P |
| [E9](E9.png) | d | 18446744073709551615 | 3 | 64 | Q = 6148914691236517205 (`0101...01`), R 0 | Q = 6148914691236517205 (`0101...01`), R 0 | P |

## Signed decimal cases

The quotient is negative when the signs differ. The remainder takes the sign of the dividend, and zero is never shown as negative.

| # | Mode | Dividend | Divisor | Size | Expected (signed) | Actual | Pass/Fail |
|---|---|---|---|---|---|---|---|
| [G1](G1.png) | d | -7 | 2 | 4 | Q `1101` = -3, R `11111` = -1 | Q `1101` = -3, R `11111` = -1 | P |
| [G2](G2.png) | d | 7 | -2 | 4 | Q `1101` = -3, R `00001` = 1 | Q `1101` = -3, R `00001` = 1 | P |
| [G3](G3.png) | d | -7 | -2 | 4 | Q `0011` = 3, R `11111` = -1 | Q `0011` = 3, R `11111` = -1 | P |
| [G4](G4.png) | d | -8 | 3 | 4 | Q `1110` = -2, R `11110` = -2 (-8 is the lowest allowed for size 4) | Q `1110` = -2, R `11110` = -2 | P |
| [G5](G5.png) | d | -6 | 3 | 4 | Q `1110` = -2, R `00000` = 0 | Q `1110` = -2, R `00000` = 0 | P |
| [G6](G6.png) | d | -1 | 1 | 4 | Q `1111` = -1, R `00000` = 0 | Q `1111` = -1, R `00000` = 0 | P |
| [G7](G7.png) | d | -1 | -1 | 4 | Q `0001` = 1, R `00000` = 0 | Q `0001` = 1, R `00000` = 0 | P |
| [G8](G8.png) | d | 0 | -5 | 4 | Q `0000` = 0, R `00000` = 0 | Q `0000` = 0, R `00000` = 0 | P |
| [G9](G9.png) | d | 8 | -16 | 4 | "The divisor 16 is too large..." | same | P |
| [G10](G10.png) | d | -8 | -16 | 4 | "The divisor 16 is too large..." | same | P |
| [G11](G11.png) | d | -100 | 7 | 8 | Q `11110010` = -14, R `111111110` = -2 | Q `11110010` = -14, R `111111110` = -2 | P |
| [G12](G12.png) | d | 100 | -7 | 8 | Q `11110010` = -14, R `000000010` = 2 | Q `11110010` = -14, R `000000010` = 2 | P |
| [G13](G13.png) | d | -100 | -7 | 8 | Q `00001110` = 14, R `111111110` = -2 | Q `00001110` = 14, R `111111110` = -2 | P |
| [G14](G14.png) | d | -128 | 1 | 8 | Q `10000000` = -128, R 0 | Q `10000000` = -128, R 0 | P |
| [G15](G15.png) | d | -128 | -1 | 8 | Q `10000000` shown as 128, Remainder: `000000000` (0) | Q `10000000` (128), Remainder: `000000000` (0) | P |

## Input format variations

| # | Mode | Dividend | Divisor | Size | Expected | Actual | Pass/Fail |
|---|---|---|---|---|---|---|---|
| [F1](F1.png) | b | `1 101` | 100 | 4 | Q `0011`, R `00001` (spaces are stripped) | Q `0011`, R `00001` | P |
| [F2](F2.png) | d | `1 3` | 4 | 4 | Q `0011`, R `00001` (read as 13) | Q `0011`, R `00001` | P |
| [F3](F3.png) | b | `0001101` | 100 | 4 | "Dividend does not fit in 4 bits" | same | P |

## Invalid inputs

| # | Mode | Dividend | Divisor | Size | Expected (web port) | Actual | Pass/Fail |
|---|---|---|---|---|---|---|---|
| [X1](X1.png) | d | 5 | 0 | 4 | "Division by zero..." | same | P |
| [X2](X2.png) | b | 101 | 000 | 4 | "Division by zero..." | same | P |
| [X3](X3.png) | d | -9 | 3 | 4 | "The dividend -9 does not fit in 4 bits..." | same | P |
| [X4](X4.png) | d | 5 | -17 | 4 | "The divisor -17 does not fit in 5 bits..." | same | P |
| [X5](X5.png) | d | +5 / 3.5 / abc / (empty) | 2 | 4 | "Invalid decimal dividend..." | same / same / same / "Please fill out this field" | P |
| [X6](X6.png) | b | 102 / -101 / (empty) | 10 | 4 | "Invalid binary dividend..." | same / same / same / "Please fill out this field" | P |
| [X7](X7.png) | d | 256 | 3 | 8 | "dividend does not fit in 8 bits" | "The dividend does not fit in 8 bits" | P |
| [X8](X8.png) | b | 10000 | 11 | 4 | "dividend does not fit in 4 bits" | "The dividend does not fit in 4 bits" | P |
| [X9](X9.png) | d | 15 | 32 | 4 | "divisor does not fit in 5 bits" | "The divisor 32 is too large" | P |
| [X10](X10.png) | d | 5 | 2 | 0 | "Data size must be a positive whole number" | "Please select a value that is no less than 1" | P |
| [X11](X11.png) | d | 5 | 2 | abc | "Data size must be a positive whole number" | "Please enter a number" | P |

## Divisors above 2^size

| # | Mode | Dividend | Divisor | Size | Expected | Actual | Pass/Fail |
|---|---|---|---|---|---|---|---|
| [D1](D1.png) | d | 5 | 31 | 4 | Q `0000`, R `00101` | "The divisor 31 is too large" | P |
| [D2](D2.png) | d | 15 | 31 | 4 | Q `0000`, R `01111` | "The divisor 31 is too large" | P |
| [D3](D3.png) | b | 1111 | 11111 | 4 | Q `0000`, R `01111` | "The divisor 31 is too large" | P |

For divisors larger than 2^size, the algorithm often gives wrong results. The cause is that `M` is `size+1` bits wide, so its top bit gets read as a sign bit. This is fixed by putting a fail-safe as the divisor would be too large for the bit size given.
