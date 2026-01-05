const http = require('http'); //Imports the Node.js built in http module.

const server = http.createServer((req, res) => { //Creates HTTP server that takes a callback function that runs each time a request hits the server.  
    console.log(req.url); //It will show were the request URL is coming from.
    if (req.method === 'GET' && req.url === '/') { //Checks which URL the client requested. '/' is the rooth path.
        res.writeHead(200, {'Content-Type': 'text/plain' //200: HTTP Status Code (ok). 
    });
        res.write('Hello World'); //Writes data to the response body. Does not end the response yet.
        res.end(); //Ends the response and sends everything written so far to the client. Without it the browser would hang forever. 
    }
});

server.listen(8080); //Tells server to start listening on port 8080. 
console.log('Listening on port 8080...'); //Logs message to terminal to confirm the server started sucessfully. 
