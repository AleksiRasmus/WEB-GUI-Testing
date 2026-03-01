// Tuodaan Express-kirjasto
const express = require("express");
const cors = require("cors");
// Luodaan Express-sovellus
const app = express();

// Otetaan käyttöön JSON-datan lukeminen request bodysta
app.use(cors());
app.use(express.json());

/*
---------------------------------------------------
 Apufunktio: Muuntaa RGB-arvot HEX-muotoon
 Syöte: r, g, b (numerot väliltä 0–255)
 Palauttaa: HEX-merkkijono (esim. #FF0000)
---------------------------------------------------
*/
function rgbToHex(r, g, b) {
    return (
        "#" +
        ((1 << 24) + (r << 16) + (g << 8) + b)
            .toString(16)
            .slice(1)
            .toUpperCase()
    );
}

/*
---------------------------------------------------
 Apufunktio: Muuntaa HEX-arvon RGB-muotoon
 Syöte: HEX-merkkijono (esim. #FF0000)
 Palauttaa: Objekti { r, g, b }
---------------------------------------------------
*/
function hexToRgb(hex) {
    // Poistetaan mahdollinen #-merkki
    const cleanHex = hex.replace("#", "");

    // Muutetaan heksadesimaaliluku kokonaisluvuksi
    const number = parseInt(cleanHex, 16);

    // Erotellaan R, G ja B bittisiirroilla
    return {
        r: (number >> 16) & 255,
        g: (number >> 8) & 255,
        b: number & 255,
    };
}

/*
---------------------------------------------------
 REST-rajapinta: RGB → HEX
 Metodi: POST
 Osoite: /rgb-to-hex
---------------------------------------------------
*/
app.post("/rgb-to-hex", (req, res) => {
    const { r, g, b } = req.body;

    // Muutetaan arvot numeroiksi ja kutsutaan muunnosfunktiota
    const hex = rgbToHex(Number(r), Number(g), Number(b));

    // Palautetaan tulos JSON-muodossa
    res.json({ hex });
});

/*
---------------------------------------------------
 REST-rajapinta: HEX → RGB
 Metodi: POST
 Osoite: /hex-to-rgb
---------------------------------------------------
*/
app.post("/hex-to-rgb", (req, res) => {
    const { hex } = req.body;

    // Muunnetaan HEX RGB-muotoon
    const rgb = hexToRgb(hex);

    // Palautetaan tulos JSON-muodossa
    res.json(rgb);
});

// Käynnistetään palvelin porttiin 3000
app.listen(3000, () => {
    console.log("Palvelin käynnissä osoitteessa http://localhost:3000");
});