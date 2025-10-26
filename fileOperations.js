import fs from 'node:fs';
import path from 'node:path';
import { OPERATION_FAILED_MSG } from './constants.js';

export const catFile = async (filePath, currentDir) => {
    try {
        if (!filePath) {
            throw new Error('File path is required');
        }

        const targetPath = path.isAbsolute(filePath)
            ? filePath
            : path.resolve(currentDir, filePath);

        const readStream = fs.createReadStream(targetPath, { encoding: 'utf8' });

        return new Promise((resolve, reject) => {
            readStream.on('data', (chunk) => {
                process.stdout.write(chunk);
            });

            readStream.on('end', () => {
                console.log(); // Add newline at the end
                resolve();
            });

            readStream.on('error', (error) => {
                reject(error);
            });
        });
    } catch (error) {
        console.log(OPERATION_FAILED_MSG);
    }
};
