const fs = require('fs');

async function downloadAndFix() {
    const res = await fetch('https://yucca.co.za/');
    let html = await res.text();
    html = html.replace(/href="\/(?!\/)/g, 'href="https://yucca.co.za/');
    html = html.replace(/src="\/(?!\/)/g, 'src="https://yucca.co.za/');
    fs.writeFileSync('index.html', html);
    console.log("Saved exact Yucca HTML to index.html");
}

downloadAndFix();
