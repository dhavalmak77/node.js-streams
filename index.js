require('dotenv').config();
const http = require('http');
const fs = require('fs');
const { Transform, pipeline } = require('node:stream');

const server = http.createServer((req, res) => {
	if (req.url !== '/') {
		return res.end();
	}

	// Read file

	// const file = fs.readFileSync('dummy_80mb.txt');
	// return res.end(file);

	// const readableStream = fs.createReadStream('dummy_80mb.txt');
	// readableStream.pipe(res);

	// Write file

	// const file = fs.readFileSync('dummy_80mb.txt');
	// fs.writeFileSync('write_80mb.txt', file);
	// res.end();

	const readableStream = fs.createReadStream('dummy_80mb.txt');
	const writeStream = fs.createWriteStream('write_80mb.txt');
	// readableStream.on('data', (chunk) => {
	// 	writeStream.write(chunk);
	// });

	const transform = new Transform({
		transform: (chunk, encoding, callback) => {
			// Transform data
			chunk = chunk.toString().toUpperCase();
			callback(null, chunk);
		}
	});

	const transformhyphens = new Transform({
		transform: (chunk, encoding, callback) => {
			callback(null, chunk.toString().split(' ').join('-'));
		}
	});

	readableStream
		.pipe(transform)
		.pipe(transformhyphens)
		// .pipe(writeStream)
		.pipe(res);

	// pipeline(
	// 	readableStream,
	// 	transform,
	// 	transformhyphens,
	// 	// writable,
	// 	res,
	// 	(err) => {
	// 		console.log(err);
	// 	}
	// );
});

const PORT = process.env.PORT || 1100;
server.listen(PORT, (req, res) => {
	console.log(`Server is running on port ${PORT}`);
});