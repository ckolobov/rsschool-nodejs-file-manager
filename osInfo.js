import os from 'node:os';
import { INVALID_INPUT_MSG, OPERATION_FAILED_MSG } from './constants.js';

export const handleOsCommand = (arg) => {
    try {
        switch (arg) {
            case '--EOL':
                console.log(`EOL: ${JSON.stringify(os.EOL)}`);
                break;

            case '--cpus':
                const cpus = os.cpus();
                console.log(`Overall amount of CPUs: ${cpus.length}`);
                cpus.forEach((cpu, index) => {
                    console.log(`CPU ${index + 1}: ${cpu.model.trim()}, ${(cpu.speed / 1000).toFixed(2)} GHz`);
                });
                break;

            case '--homedir':
                console.log(`Home directory: ${os.homedir()}`);
                break;

            case '--username':
                console.log(`System user name: ${os.userInfo().username}`);
                break;

            case '--architecture':
                console.log(`CPU architecture: ${os.arch()}`);
                break;

            default:
                console.log(INVALID_INPUT_MSG);
        }
    } catch (error) {
        console.log(OPERATION_FAILED_MSG);
    }
};
