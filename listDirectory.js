import fs from 'node:fs/promises';
import path from 'node:path';
import { OPERATION_FAILED_MSG } from './constants.js';

// ANSI color codes
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    cyan: '\x1b[36m',
    white: '\x1b[37m',
    gray: '\x1b[90m'
};

const getFileType = async (filePath) => {
    try {
        const stats = await fs.stat(filePath);
        return stats.isDirectory() ? 'directory' : 'file';
    } catch (error) {
        return 'unknown';
    }
}

const colorize = (text, color) => {
    return `${color}${text}${colors.reset}`;
}

const prepareData = async (dirPath) => {
    const items = await fs.readdir(dirPath);

    const data = await Promise.all(
        items.map(async (item) => {
            const fullPath = path.join(dirPath, item);
            const type = await getFileType(fullPath);
            return {
                name: item,
                type
            };
        })
    );

    // Sort: folders first, then files, both alphabetically
    data.sort((a, b) => {
        if (a.type === b.type) {
            return a.name.localeCompare(b.name);
        }
        return a.type === 'directory' ? -1 : 1;
    });

    // Add index after sorting
    data.forEach((item, index) => {
        item.index = index;
    });

    return data;
}

const INDEX_COLUMN_TITLE = '(index)';
const NAME_COLUMN_TITLE = 'Name';
const TYPE_COLUMN_TITLE = 'Type';

const drawTable = (data) => {
    const indexWidth = Math.max(7, data.length.toString().length + 2);
    const nameWidth = Math.max(4, ...data.map(d => d.name.length + 4));
    const typeWidth = Math.max(4, ...data.map(d => d.type.length + 4));

    const topBorder = '┌' + '─'.repeat(indexWidth) + '┬' +
                        '─'.repeat(nameWidth) + '┬' +
                        '─'.repeat(typeWidth) + '┐';
    const separator = '─'.repeat(indexWidth) + '┼' +
                        '─'.repeat(nameWidth) + '┼' +
                        '─'.repeat(typeWidth);

    const bottomBorder = '└' + '─'.repeat(indexWidth) + '┴' +
                        '─'.repeat(nameWidth) + '┴' +
                        '─'.repeat(typeWidth) + '┘';

    console.log(topBorder);

    // Header
    const header = `│${colorize(INDEX_COLUMN_TITLE, colors.gray).padEnd(indexWidth + 9)}` +
                    `│${colorize(NAME_COLUMN_TITLE, colors.white).padEnd(nameWidth + 9)}` +
                    `│${colorize(TYPE_COLUMN_TITLE, colors.white).padEnd(typeWidth + 9)}│`;
    console.log(header);
    console.log('├' + separator + '┤');

    // Data rows
    data.forEach(item => {
        const indexStr = colorize(item.index.toString(), colors.gray).padEnd(indexWidth + 9);
        const nameStr = colorize(`'${item.name}'`, colors.green).padEnd(nameWidth + 9);
        const typeStr = colorize(`'${item.type}'`, colors.green).padEnd(typeWidth + 9);
        console.log(`│${indexStr}│${nameStr}│${typeStr}│`);
    });

    console.log(bottomBorder);
}

export const listDirectory = async (dirPath = '.') => {
    try {
        const data = await prepareData(dirPath);
        drawTable(data);
    } catch (error) {
        console.log(OPERATION_FAILED_MSG);
    }
}
