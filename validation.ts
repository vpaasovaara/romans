import { romanNumberValidationSchema, romans, validSubtractiveCombinations, type RomanNumeral } from "./constants";

export function splitRomanNumerals(roman: string): RomanNumeral[] {

    // split and filter out empty strings
    const result = roman.split('').filter(Boolean);

    // validate parsed result
    const parsedResult = romanNumberValidationSchema.safeParse(result);

    // throw error if validation fails
    if (!parsedResult.success) {
        throw new Error("Virheellinen roomalainen numero");
    }

    return parsedResult.data;
}

export function checkForMoreThanThreeConsecutiveSameNumerals(romanNumerArray: RomanNumeral[], currentValue: RomanNumeral): void {
    if (romanNumerArray.length < 4) return;

    if (romanNumerArray.every(n => n === currentValue)) {
        throw new Error(`Roomalaisessa numerossa ei voi olla neljää peräkkäistä ${currentValue}-merkkiä`);
    }
}

export function checkForConsecutiveVLD(romanNumerArray: RomanNumeral[], currentValue: RomanNumeral): void {
    if (romanNumerArray.length < 2) return;

    if (['V', 'L', 'D'].includes(currentValue) && romanNumerArray.every(n => n === currentValue)) {
        throw new Error(`Roomalaisessa numerossa ei voi olla peräkkäisiä ${currentValue}-merkkejä`);
    }
}

export function checkForValidSubstractiveCombination(currentValue: RomanNumeral, nextValue: RomanNumeral | undefined): void {
    if (!nextValue) return;

    if (romans[nextValue] > romans[currentValue]) {
        if (!validSubtractiveCombinations[currentValue].includes(nextValue)) {
            throw new Error(`Virheellinen sijoitus roomalaisessa numerossa: ${currentValue} ennen ${nextValue}`);
        }
    }
}