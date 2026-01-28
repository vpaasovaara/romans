import { z } from "zod";

export const romans = {
    "I": 1,
    "V": 5,
    "X": 10,
    "L": 50,
    "C": 100,
    "D": 500,
    "M": 1000,
} as const;

export type RomanNumeral = keyof typeof romans;

export const validSubtractiveCombinations: Record<RomanNumeral, RomanNumeral[]> = {
    "I": ["V", "X"],
    "V": [],
    "X": ["L", "C"],
    "L": [],
    "C": ["D", "M"],
    "D": [],
    "M": [],
} as const;

export const romanNumberValidationSchema = z.array(z.enum(Object.keys(romans) as RomanNumeral[]));