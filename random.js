/**
 * Утилиты для работы с случайными числами и массивами
 */

/**
 * Генерирует случайное целое число в диапазоне [min, max]
 * @param {number} min - минимальное значение (включительно)
 * @param {number} max - максимальное значение (включительно)
 * @returns {number} случайное целое число
 */
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Создает двумерный массив заданного размера со случайными числами
 * @param {number} rows - количество строк
 * @param {number} cols - количество столбцов
 * @param {number} min - минимальное значение (по умолчанию -100)
 * @param {number} max - максимальное значение (по умолчанию 100)
 * @returns {number[][]} двумерный массив со случайными числами
 */
function createRandomArray(rows, cols, min = -100, max = 100) {
    const array = [];
    for (let i = 0; i < rows; i++) {
        const row = [];
        for (let j = 0; j < cols; j++) {
            row.push(getRandomInt(min, max));
        }
        array.push(row);
    }
    return array;
}

export {
    getRandomInt,
    createRandomArray
};

