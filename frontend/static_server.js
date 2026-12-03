const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000 ;
const indexPath = path.resolve(__dirname, 'index.html');

const server = http.createServer((req, res) => {
    fs.readFile(indexPath, (err, content) => {
        if (err) {
            res.writeHead(500);
            res.end('Error loading index.html');
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    console.log(`Placement Prep Web UI running live at http://localhost:${PORT}`);
});
