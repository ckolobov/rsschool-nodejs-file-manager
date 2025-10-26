import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs/promises';
import { printCurrentDir } from './utils/printCurrentDir.js';
import {
    INVALID_INPUT_MSG,
    OPERATION_FAILED_MSG,
    SUPPORTED_COMMANDS
} from './constants.js';
import { listDirectory } from './listDirectory.js';
import { handleOsCommand } from './osInfo.js';
import {
    catFile,
    addFile,
    makeDirectory,
    renameFile,
    copyFile,
    moveFile,
    deleteFile
} from './fileOperations.js';
import { hashFile } from './hashOperations.js';
import { compressFile, decompressFile } from './compressionOperations.js';

let currentDir = os.homedir();

const navigateUp = () => {
    const parentDir = path.dirname(currentDir);

    if (parentDir !== currentDir) {
        currentDir = parentDir;
    }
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
    } catch (error) {
        console.log(OPERATION_FAILED_MSG);
    }
};

export const handleInput = async (input) => {
    console.log(`Got input message: ${input}`);
    const parts = input.split(' ');
    const command = parts[0];
    const args = parts.slice(1);

    if (!SUPPORTED_COMMANDS.hasOwnProperty(command)) {
        console.log(INVALID_INPUT_MSG);
    }

    if (command === 'up') {
        navigateUp();
    }

    if (command === 'cd') {
        if (!args[0]) {
            console.log(INVALID_INPUT_MSG);
        } else {
            await changeDirectory(args[0]);
        }
    }

    if (command === 'ls') {
        await listDirectory(currentDir);
    }

    if (command === 'cat') {
        if (!args[0]) {
            console.log(INVALID_INPUT_MSG);
        } else {
            await catFile(args[0], currentDir);
        }
    }

    if (command === 'add') {
        if (!args[0]) {
            console.log(INVALID_INPUT_MSG);
        } else {
            await addFile(args[0], currentDir);
        }
    }

    if (command === 'mkdir') {
        if (!args[0]) {
            console.log(INVALID_INPUT_MSG);
        } else {
            await makeDirectory(args[0], currentDir);
        }
    }

    if (command === 'rn') {
        if (!args[0] || !args[1]) {
            console.log(INVALID_INPUT_MSG);
        } else {
            await renameFile(args[0], args[1], currentDir);
        }
    }

    if (command === 'cp') {
        if (!args[0] || !args[1]) {
            console.log(INVALID_INPUT_MSG);
        } else {
            await copyFile(args[0], args[1], currentDir);
        }
    }

    if (command === 'mv') {
        if (!args[0] || !args[1]) {
            console.log(INVALID_INPUT_MSG);
        } else {
            await moveFile(args[0], args[1], currentDir);
        }
    }

    if (command === 'rm') {
        if (!args[0]) {
            console.log(INVALID_INPUT_MSG);
        } else {
            await deleteFile(args[0], currentDir);
        }
    }

    // Handle 'os' command
    if (command === 'os') {
        if (!args[0]) {
            console.log(INVALID_INPUT_MSG);
        } else {
            handleOsCommand(args[0]);
        }
    }

    if (command === 'hash') {
        if (!args[0]) {
            console.log(INVALID_INPUT_MSG);
        } else {
            await hashFile(args[0], currentDir);
        }
    }

    if (command === 'compress') {
        if (!args[0] || !args[1]) {
            console.log(INVALID_INPUT_MSG);
        } else {
            await compressFile(args[0], args[1], currentDir);
        }
    }

    if (command === 'decompress') {
        if (!args[0] || !args[1]) {
            console.log(INVALID_INPUT_MSG);
        } else {
            await decompressFile(args[0], args[1], currentDir);
        }
    }

    printCurrentDir(currentDir);
};
