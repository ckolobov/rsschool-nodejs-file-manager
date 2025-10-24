import os from 'node:os';
import path from 'node:path';
import { printCurrentDir } from './utils/printCurrentDir.js';

let currentDir = os.homedir();

const navigateUp = () => {
    const parentDir = path.dirname(currentDir);

    if (parentDir !== currentDir) {
        currentDir = parentDir;
    }

    printCurrentDir(currentDir);
};

export const handleInput = (input) => {
    console.log(`Got input message: ${input}`);
    if (input === 'up') {
        navigateUp();
        return;
    }

    printCurrentDir(currentDir);
};
