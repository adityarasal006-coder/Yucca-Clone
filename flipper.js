const fs = require('fs');
const https = require('https');

async function downloadUrl(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
}

async function fixMistake() {
    let mainJs = await downloadUrl('https://yucca.co.za/wp-content/themes/yucca/dist/main.js');
    let commonJs = await downloadUrl('https://yucca.co.za/wp-content/themes/yucca/dist/common.js');

    // ONLY flip animation values (like 100 or higher) to avoid destroying layout matrices like -50%
    function targetedFlip(code) {
        return code.replace(/(x|xPercent|xVw)\s*:\s*(['"`]?)\s*(-?)([0-9.]+)(%|vw|px|)\2(,?)/g, (match, prefix, quote, sign, num, unit, comma) => {
            // ONLY flip if the number is NOT 50 (which is always used for centering layout)
            if (num === '50' || parseFloat(num) < 10) {
                return match; // Don't touch layout variables!
            }
            const newSign = sign === '-' ? '' : '-'; 
            return `${prefix}:${quote}${newSign}${num}${unit}${quote}${comma}`;
        });
    }

    mainJs = targetedFlip(mainJs);
    commonJs = targetedFlip(commonJs);

    fs.writeFileSync('main_flipped.js', mainJs);
    fs.writeFileSync('common_flipped.js', commonJs);
    console.log("Fixed layout overlaps by skipping centering variables!");
}

fixMistake();
