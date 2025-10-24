import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs/promises';
import { printCurrentDir } from './utils/printCurrentDir.js';
import { OPERATION_FAILED_MSG } from './constants.js';

let currentDir = os.homedir();

const navigateUp = () => {
    const parentDir = path.dirname(currentDir);

    if (parentDir !== currentDir) {
        currentDir = parentDir;
    }

    printCurrentDir(currentDir);
};

const changeDirectory = async (dirPath) => {
    try {
        const targetPath = path.isAbsolute(dirPath)
            ? dirPath
            : path.resolve(currentDir, dirPath);

        const stats = await fs.stat(targetPath);

        if (!stats.isDirectory()) {
            throw new Error('Not a directory');
        }

        currentDir = targetPath;
        printCurrentDir(currentDir);
    } catch (error) {
        console.log(OPERATION_FAILED_MSG);
        printCurrentDir(currentDir);
    }
};

export const handleInput = async (input) => {
    console.log(`Got input message: ${input}`);
    const parts = input.split(' ');
    const command = parts[0];
    const args = parts.slice(1);

    if (command === 'up') {
        navigateUp();
        return;
    }

    if (command === 'cd') {
        await changeDirectory(args[0]);
        return;
    }

    printCurrentDir(currentDir);
};
