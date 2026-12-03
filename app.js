const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

    res.end(`
        <h1>¡Hola Mundo! - Despliegue automatizado</h1>
        <p>Mi primera aplicación web con JavaScript y Docker.</p>
        <p>Práctica de DevOps - ITLA</p>
    `);
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});