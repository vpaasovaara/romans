# Roomalaisten numeroiden kääntö kymmenjärjestelmän luvuksi

## Esivalmistelut

1. Testaa onko bun asennettu koneelle: `bun -v`. Asenna bun jos sitä ei ole koneella: https://bun.sh/
2. Asenna riippuvuudet: `bun install`
3. Aja ohjelma: `bun run index.ts`

## Tehtävän kuvaus

Startup haluaa rakentaa ison verkkopalvelun globaalille markkinalle, joka kääntää
roomalaisia numeroita kymmenjärjestelmän luvuiksi. Pystytkö koodaamaan tähän
fiksun moottorin parissa tunnissa Javalla, TypeScriptillä tai Kotlinilla ? Demoon1
riittää komentorivipohjainen käyttöliittymä, jossa luetaan roomalainen numero ja
tulostetaan kymmenluku.

Asiakas on tunnistanut liiketoiminnan kriittiseksi menestystekijäksi teknisen
ratkaisun eleganssin. Tee kaunista koodia ja hyödynnä ohjelmointikielen
ominaisuuksia ja parhaita käytäntöjä.


## Roomalaisten numeroiden säännöt

1. Symbolit luetaan vasemmalta oikealle
2. Yksi symboli voi esiintyä kolme kertaa peräkkäin numerossa
3. Symboleita I, X, C voi käyttää vähennyksessä ja vain ennen seuraavaksi isompaa numeroa: I: [V, X], X: [L, C], C: [D, M]
4. V, L, D symboleita ei käytetä toistuvasti ja ei käytetä vähennyksessä