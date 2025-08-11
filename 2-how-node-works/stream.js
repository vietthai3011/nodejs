import http from "http";
import * as fs from "node:fs";

const server = http.createServer();


server.on("request", (req, res) => {
    //Solution 1
    // fs.readFile("./test-file.txt", (err, data) => {
    //     if (err) console.log(err);
    //
    //     res.end(data);
    // });

    //Solution 2
    // const readable = fs.createReadStream("./test-file.txt");
    // readable.on("data", (chunk) => {
    //     res.write(chunk);
    // });
    //
    // readable.on("end", () => {
    //     res.end();
    // });
    //
    // readable.on("error", err => {
    //     console.log(err);
    //     res.writeHead(500);
    //     res.end("File not found");
    // });

    //Solution 3
    const readable = fs.createReadStream("./test-file.txt");
    readable.pipe(res);
});


server.listen(8000, "localhost", () => {
    console.log("Listening...");
});