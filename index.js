const express = require('express');
const app = express();

const EMAIL = 'qodirov.izzatjon.rambo.mb@gmail.com'; 

const pathName = EMAIL.replace(/[^a-zA-Z0-9]/g, '_');

function gcd(a, b) {
    while (b !== 0n) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

app.get(`/${pathName}`, (req, res) => {
    res.type('text/plain');

    const { x, y } = req.query;

    const isNaturalNumber = (val) => /^[1-9]\d*$/.test(val);

    if (!isNaturalNumber(x) || !isNaturalNumber(y)) {
        return res.send('NaN');
    }

    try {
        const bigX = BigInt(x);
        const bigY = BigInt(y);

        const lcm = (bigX * bigY) / gcd(bigX, bigY);

        res.send(lcm.toString());
    } catch (error) {
        res.send('NaN');
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server ishga tushdi!`);
    console.log(`Tekshirish uchun havola: http://localhost:${PORT}/${pathName}?x=12&y=18`);
});