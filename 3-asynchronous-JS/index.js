import * as fs from "node:fs";
import superagent from "superagent";

const readFilePro = file => {
    return new Promise((resolve, reject) => {
        fs.readFile(file, (err, data) => {
            if (err) reject(err);
            resolve(data);
        });
    });
};

readFilePro("./dog.txt")
    .then(data => {
        return superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
    })
    .then(res => console.log(res.body.message))
    .catch(err => console.log(err));