const http = require('http');
const port = 8080
const server = http.createServer((req, res) => {
    if(req.url === '/home') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end('<h1>Home page</h1>');
    }
    if(req.url === '/users') {
        const users = [
            {
                name: 'Gustavo Bento',
                email: 'gfmb94@gmail.com',
            },
            {
                name: 'João da Silva',
                email: 'joaosilva@gmail.com',
            }
        ]
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify(users));
    }
})

server.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
})