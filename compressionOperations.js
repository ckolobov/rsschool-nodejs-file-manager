import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import { OPERATION_FAILED_MSG } from './constants.js';

export const compressFile = async (sourcePath, destPath, currentDir) => {
    if (!sourcePath || !destPath) {
        throw new Error('Source and destination paths are required');
    }

    try {
        const sourceFilePath = path.isAbsolute(sourcePath)
            ? sourcePath
            : path.resolve(currentDir, sourcePath);

        const destFilePath = path.isAbsolute(destPath)
            ? destPath
            : path.resolve(currentDir, destPath);

        const readStream = fs.createReadStream(sourceFilePath);
        const brotliCompress = zlib.createBrotliCompress();
        const writeStream = fs.createWriteStream(destFilePath);

        await pipeline(readStream, brotliCompress, writeStream);
    } catch (error) {
        console.log(OPERATION_FAILED_MSG);
    }
};

export const decompressFile = async (sourcePath, destPath, currentDir) => {
    if (!sourcePath || !destPath) {
        throw new Error('Source and destination paths are required');
    }

    try {
        const sourceFilePath = path.isAbsolute(sourcePath)
            ? sourcePath
            : path.resolve(currentDir, sourcePath);

        const destFilePath = path.isAbsolute(destPath)
            ? destPath
            : path.resolve(currentDir, destPath);

        const readStream = fs.createReadStream(sourceFilePath);
        const brotliDecompress = zlib.createBrotliDecompress();
        const writeStream = fs.createWriteStream(destFilePath);

        await pipeline(readStream, brotliDecompress, writeStream);
    } catch (error) {
        console.log(OPERATION_FAILED_MSG);
    }
};
