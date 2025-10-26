import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { finished } from 'node:stream/promises';
import { OPERATION_FAILED_MSG } from './constants.js';

export const hashFile = async (filePath, currentDir) => {
    if (!filePath) {
        throw new Error('File path is required');
    }

    try {
        const targetPath = path.isAbsolute(filePath)
            ? filePath
            : path.resolve(currentDir, filePath);

        const hash = crypto.createHash('sha256');
        const readStream = fs.createReadStream(targetPath);

        readStream.on('data', (chunk) => {
            hash.update(chunk);
        });

        await finished(readStream);

        const hexHash = hash.digest('hex');
        console.log(hexHash);
    } catch (error) {
        console.log(OPERATION_FAILED_MSG);
    }
};
