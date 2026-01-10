const express = require('express');

const app = express();
const port = 3000;

function startProject(path) {
	app.use(express.static(path + '/src'));
	app.get('', (req, res) => {
		res.sendFile(path + '/index.html');
	});
	app.listen(port, () => {
		console.log('Listening at http://localhost:' + port);
	});
}

const main = async () => {
	const path = __dirname;
	startProject(path);
};

main();