const fs = require('fs');
const { Readable, Writable, Transform, pipeline } = require('node:stream');

const readable = new Readable({
    highWaterMark: 16,
    read: () => { }
});

readable.on('data', (chunk) => {
    console.log(chunk.toString());
});

const isHighWatermark = readable.push('Hello World!');
console.log('isHighWatermark', isHighWatermark);

const writable = new Writable({
    write: (chunk) => {
        console.log(chunk.toString());
    }
});

writable.write('HELLO');

const fileStream = fs.createReadStream('dummy_80mb.txt');

const transform = new Transform({
    transform: (chunk) => {
        return chunk.toString().toUpperCase();
    }
});

const transformhyphens = new Transform({
    transform: (chunk, encoding, callback) => {
        callback(null, chunk.toString().split(' ').join('-'));
    }
});

fileStream.pipe(transform).pipe(transformhyphens);

// pipeline(
//     fileStream,
//     transform,
//     transformhyphens,
//     writable,
//     (err) => {
//         console.log(err);
//     }
// );