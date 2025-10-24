import readline from 'node:readline';
import os from 'node:os';
import { printCurrentDir } from './utils/printCurrentDir.js';

const args = process.argv.slice(2);
const usernameArg = args.find(arg => arg.startsWith('--username='));

if (!usernameArg) {
    console.error('Please provide username: npm run start -- --username=your_username');
    process.exit(1);
}

const username = usernameArg.split('=')[1];

if (!username) {
    console.error('Username cannot be empty');
    process.exit(1);
}

const startDir = os.homedir();

console.log(`Welcome to the File Manager, ${username}!`);
printCurrentDir(startDir);

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let currentDir = os.homedir();
rl.on('line', (input) => {
    const trimmedInput = input.trim();

    if (trimmedInput === '.exit') {
        rl.close();
        return;
    }

    console.log(`Got input message: ${trimmedInput}`);
    printCurrentDir(currentDir);
});

rl.on('close', () => {
    console.log(`Thank you for using File Manager, ${username}, goodbye!`);
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log(`\nThank you for using File Manager, ${username}, goodbye!`);
    process.exit(0);
});
