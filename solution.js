import { createRandomArray } from './random.js';
import { analyzeArray } from './analysis.js';
import { displayFullReport } from './display.js';
import { CONFIG } from './config.js';

function main() {
    const array = createRandomArray(
        CONFIG.ROWS,
        CONFIG.COLS,
        CONFIG.MIN_VALUE,
        CONFIG.MAX_VALUE
    );

    const analysisResult = analyzeArray(array);

    displayFullReport(array, analysisResult);
}

main();
