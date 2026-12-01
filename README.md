# Let It Happen – Taste Your Personality

Personalizovaná produktová webová stránka limitované edice plechovky **Let It Happen**.
Projekt vznikl jako školní zadání „Taste Your Personality“. Nejde o reklamu na Coca-Colu, ale o reklamu na mě v podobě Coca-Coly.

**Živá ukázka:** https://patrikos-amigos.github.io/-taste-my-personality/

## Koncept

Plechovka stojí na klávesnici, za ní se točí gramofonová deska a okolo leží sluchátka a burger. Je to můj svět: **hudba, klávesnice (programování a hry) a dobré jídlo**. Název edice *Let It Happen* je inspirovaný písní od Tame Impala, kterou mám rád, a také mottem „nech věci plynout“.

## Význam grafických prvků

| Prvek | Význam |
|---|---|
| Plechovka | Vlastní červená edice s mým jménem místo „Coke“ a nápisem *Let It Happen* místo původního loga. Na zadní straně jsou vtipné „ingredience“ a equalizer místo čárového kódu. |
| Gramofonová deska | Hudba je středobod celé kompozice a deska se pomalu otáčí za plechovkou. |
| Klávesnice | Plechovka na ní stojí. Je to můj pracovní nástroj. |
| Sluchátka | Hudba, kterou poslouchám při práci i hraní. |
| Burger | Jídlo, bez kterého se žádný den neobejde. |
| Equalizer a vlna | Vlna na plechovce je tvarovaná jako zvuková vlna a v hlavičce stránky se hýbe equalizer. |

**Paleta:** červená `#D61A1F`, černá `#141414`, krémová `#F4E9D6`, hořčicová `#F2B632`.

## Animace a interakce

- Plechovka levituje a po najetí myší (na mobilu po klepnutí, z klávesnice přes Tab) se otočí na zadní stranu a vyletí nahoru. Vše je čisté CSS (`:hover`, `:focus` a `:has()`), stránka **neobsahuje žádný JavaScript**.
- Při otočení plechovky se předměty (klávesnice, sluchátka, burger) rozjedou.
- Gramofonová deska se plynule otáčí, equalizer v hlavičce se hýbe.
- Při nastavení „omezit pohyb“ v systému se animace vypnou.

## Struktura projektu

```
taste-my-personality/
├── index.html
├── favicon.svg
├── README.md
├── css/style.css
├── fonts/            Anton, Poppins
└── images/           can-front.png, can-back.png, mockup.png,
                      headphones.svg, keyboard.svg, burger.svg
```

## Zdroje a použité materiály

- **Startovní projekt:** Coca-Cola-3D-Rotation od Umesh Joshi (Ralph) z GitHubu. Z něj je převzatý princip otáčení plechovky pomocí `mask-image` a `background-blend-mode` a obrázek `images/mockup.png` (stříbrná plechovka). Zbytek (HTML, CSS, kompozice) je přepsaný.
- **Potisk plechovky** (`can-front.png`, `can-back.png`) jsem vytvořil sám pomocí SVG a vyrenderoval do PNG.
- **Sluchátka, klávesnice, burger** jsou vlastní SVG ilustrace.
- **Fonty:** [Anton](https://fonts.google.com/specimen/Anton) a [Poppins](https://fonts.google.com/specimen/Poppins), obě pod licencí SIL Open Font License. Kurzíva na plechovce je TeX Gyre Chorus (GUST Font License).
- **Název** *Let It Happen* je odkaz na stejnojmennou píseň, text písně není použitý.
