const fs = require('fs');
const path = require('path');

const srcDir = __dirname;
const destDir = path.join(srcDir, 'refined_project');

// Create directories
const dirs = ['css', 'js', 'utils', ''];
dirs.forEach(d => {
    const dirPath = path.join(destDir, d);
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
});

// Helper to remove comments
function removeComments(content, ext) {
    if (ext === '.css') {
        return content.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*[\r\n]/gm, '');
    } else if (ext === '.js') {
        let res = content.replace(/\/\*[\s\S]*?\*\//g, '');
        res = res.replace(/^\s*\/\/.*$/gm, '');
        return res.replace(/^\s*[\r\n]/gm, '');
    } else if (ext === '.html') {
        return content.replace(/<!--[\s\S]*?-->/g, '').replace(/^\s*[\r\n]/gm, '');
    }
    return content;
}

try {
    const files = fs.readdirSync(srcDir);
    let count = 0;
    files.forEach(file => {
        const fullPath = path.join(srcDir, file);
        if (fs.statSync(fullPath).isDirectory() || file === 'refine.js') return;
        
        const ext = path.extname(file);
        let destPath = '';
        
        if (ext === '.css') destPath = path.join(destDir, 'css', file);
        else if (file === 'flipper.js' || file === 'fetch.js') destPath = path.join(destDir, 'utils', file);
        else if (ext === '.js') destPath = path.join(destDir, 'js', file);
        else if (ext === '.html') destPath = path.join(destDir, file);
        else return; // skip other files
        
        let content = fs.readFileSync(fullPath, 'utf8');
        content = removeComments(content, ext);
        fs.writeFileSync(destPath, content);
        console.log(`Refined & moved: ${file} -> ${path.relative(srcDir, destPath)}`);
        count++;
    });
    console.log(`\nSuccessfully refined and organized ${count} files into the 'refined_project' folder.`);
} catch (error) {
    console.error("Error running script:", error);
}
