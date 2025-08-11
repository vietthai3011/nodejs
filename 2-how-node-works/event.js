import {EventEmitter} from "node:events";

import http from "http";

class Sales extends EventEmitter {
    constructor() {
        super();
    }
}

const myEmitter = new Sales();

myEmitter.on("newSale", () => {
    console.log("Three are a new sale!");
});

myEmitter.on("newSale", () => {
    console.log("Costumer name: Thai");
});

myEmitter.on("newSale", (stock) => {
    console.log(`There are now ${stock} items left in stock.`);
});

myEmitter.emit("newSale", 9);

const server = http.createServer();

server.on("request", (req, res) => {
    console.log("Request receiver!");
    console.log(req.url);
    res.end("Request receiver!");
});

server.on("request", (req, res) => {
    console.log(req.url);
    console.log("Another receiver!");
});

server.on("close", () => {
    console.log("Server closed");
});

server.listen(8000, "localhost", () => {
    console.log("Waiting for requests...");
});










