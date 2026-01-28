import { romans, type RomanNumeral } from "./constants";
import { checkForConsecutiveVLD, checkForMoreThanThreeConsecutiveSameNumerals, checkForValidSubstractiveCombination, splitRomanNumerals } from "./validation";

const prompt = 'Anna roomalainen numero ja muunna se kymmenluvuksi: ';
process.stdout.write(prompt);

for await (const line of console) {
    try {
        const romanNumerals = splitRomanNumerals(line.trim());
        const decimalValue = romanToDecimal(romanNumerals);

        console.log(`Kymmenluku: ${decimalValue}`);
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error(`Virhe: ${error.message}`);
        } else {
            console.error('Tuntematon virhe');
        }
    } finally {
        process.exit(0);
    }
}

function romanToDecimal(romanNumerArray: RomanNumeral[]): number {
    return romanNumerArray.reduce((total, current, index, array) => {
        // get current numeral value
        const currentValue = romans[current];
        const nextNumeral = index + 1 < array.length ? array[index + 1] : undefined;
        const nextValue = nextNumeral ? romans[nextNumeral] : 0;
        const slice = array.slice(index, index + 4);

        // check for consecutive numerals
        checkForMoreThanThreeConsecutiveSameNumerals(slice, current);

        // check for consecutive V, L, D
        checkForConsecutiveVLD(slice, current);

        // validate subtractive combinations
        checkForValidSubstractiveCombination(current, nextNumeral);

        return currentValue < nextValue ? total - currentValue : total + currentValue;
    }, 0);
}