require('dotenv').config();
const http = require('http');

const server = http.createServer((req, res) => {
    console.log('Route hit:', req.url);
});

const PORT = process.env.PORT;
server.listen(PORT, (req, res) => {
    console.log(`Server is running on port ${PORT}`);
});