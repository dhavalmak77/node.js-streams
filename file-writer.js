const fs = require('fs');

const writeStream = fs.createWriteStream('cli-output.txt');
const readableStream = process.stdin;

readableStream.pipe(writeStream);