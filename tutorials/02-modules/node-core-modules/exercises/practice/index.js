/**** NODE CORE MODULES: PRACTICE ****/

/*
    Practice using Node's native core libraries to look up system metrics 
    and construct automated local files.
*/

/** EXERCISE **/

// TODO: Use CommonJS syntax to import os, path, and fs
const fs = require("fs");
const os = require("os");
const path = require("path");

/*
    TODO: Build a local file generator script.
    1. Look up the total system memory of the computer using 'os.totalmem()'.
    2. Create a template literal string named 'memoryStats' reading: "Total System Memory: [bytes] bytes."
    3. Use 'path.join' to map a target file path pointing to a file named "system.txt".
    4. Use 'fs.writeFileSync' to save that string into that path destination.
    5. Use 'fs.readFileSync' in a try/catch block to read from the new file.
*/

let totalSystemMemory = os.totalmem();
let memoryStats = `Total System Memory: ${totalSystemMemory} bytes.`;

const filePath = path.join("system.txt");

fs.writeFileSync(filePath, memoryStats);

try {
	const fileContent = fs.readFileSync(filePath, "utf-8");
	console.log(fileContent);
} catch (error) {
	console.log("Error reading file:", error.message);
}
