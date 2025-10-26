import fs from 'node:fs';
import fsPromises from 'node:fs/promises';
import path from 'node:path';
import { finished } from 'node:stream/promises';
import { OPERATION_FAILED_MSG } from './constants.js';

export const catFile = async (filePath, currentDir) => {
    if (!filePath) {
        throw new Error('File path is required');
    }

    try {
        const targetPath = path.isAbsolute(filePath)
            ? filePath
            : path.resolve(currentDir, filePath);

        const readStream = fs.createReadStream(targetPath, { encoding: 'utf8' });

        readStream.pipe(process.stdout);
        await finished(readStream);

        console.log(); // Add newline at the end
    } catch (error) {
        console.log(OPERATION_FAILED_MSG);
    }
};

export const addFile = async (fileName, currentDir) => {
    if (!fileName) {
        throw new Error('File name is required');
    }

    try {
      const targetPath = path.resolve(currentDir, fileName);
      const writeStream = fs.createWriteStream(targetPath);

      // Close the stream immediately to create an empty file
      writeStream.end();

      // Wait for the stream to finish
      await finished(writeStream);
    } catch (error) {
        console.log(OPERATION_FAILED_MSG);
    }
};

export const makeDirectory = async (dirName, currentDir) => {
    if (!dirName) {
        throw new Error('Directory name is required');
    }

    try {
        const targetPath = path.resolve(currentDir, dirName);
        await fsPromises.mkdir(targetPath);
    } catch (error) {
        console.log(OPERATION_FAILED_MSG);
    }
};

export const renameFile = async (filePath, newFilename, currentDir) => {
    if (!filePath || !newFilename) {
        throw new Error('File path and new filename are required');
    }

    try {
        const oldPath = path.isAbsolute(filePath)
            ? filePath
            : path.resolve(currentDir, filePath);

        const dirName = path.dirname(oldPath);
        const newPath = path.resolve(dirName, newFilename);

        await fsPromises.rename(oldPath, newPath);
    } catch (error) {
        console.log(OPERATION_FAILED_MSG);
    }
};
