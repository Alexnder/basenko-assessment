/**
 * Функции для анализа массивов
 */

/**
 * Находит строку с минимальным значением в двумерном массиве
 * @param {number[][]} array - двумерный массив
 * @returns {{rowIndex: number, colIndex: number, value: number}} информация о минимальном элементе
 */
function findMinValuePosition(array) {
    if (!array || array.length === 0 || array[0].length === 0) {
        return { rowIndex: -1, colIndex: -1, value: null };
    }

    let minValue = array[0][0];
    let minRowIndex = 0;
    let minColIndex = 0;

    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array[i].length; j++) {
            if (array[i][j] < minValue) {
                minValue = array[i][j];
                minRowIndex = i;
                minColIndex = j;
            }
        }
    }

    return { rowIndex: minRowIndex, colIndex: minColIndex, value: minValue };
}

/**
 * Находит наименьшее положительное число в массиве
 * @param {number[]} row - одномерный массив чисел
 * @returns {number|null} наименьшее положительное число или null, если таких нет
 */
function findSmallestPositive(row) {
    if (!row || row.length === 0) {
        return null;
    }

    let minPositive = null;

    for (const num of row) {
        // Математически: ноль — ни положительный, ни отрицательный. Исключаем
        if (num < 0) {
            continue;
        }

        if (minPositive === null || num < minPositive) {
            minPositive = num;
        }
    }

    return minPositive;
}

/**
 * Проверяет, являются ли три числа одинаковыми по знаку
 * @param {number} num1 - первое число
 * @param {number} num2 - второе число
 * @param {number} num3 - третье число
 * @returns {boolean} true, если все три положительные или все три отрицательные
 */
function areSameSign(num1, num2, num3) {
    // Проверяем, все ли три числа положительные
    const allPositive = num1 > 0 && num2 > 0 && num3 > 0;
    // Проверяем, все ли три числа отрицательные
    const allNegative = num1 < 0 && num2 < 0 && num3 < 0;

    return allPositive || allNegative;
}

/**
 * Подсчитывает минимальное количество замен, необходимых для того,
 * чтобы не было 3 подряд положительных или отрицательных чисел
 *
 * Алгоритм: жадный подход - при обнаружении 3 подряд одинаковых по знаку,
 * заменяем средний элемент и пропускаем следующие 2 позиции
 *
 * @param {number[]} row - одномерный массив чисел
 * @returns {number} минимальное количество необходимых замен
 */
function countMinReplacements(row) {
    if (!row || row.length < 3) {
        return 0;
    }

    let replacements = 0;
    let i = 0;

    while (i <= row.length - 3) {
        // Проверяем тройку элементов начиная с позиции i
        if (areSameSign(row[i], row[i + 1], row[i + 2])) {
            replacements++;
            // Пропускаем следующие два элемента, так как замена среднего элемента
            // гарантирует, что следующие две тройки не будут иметь 3 одинаковых по знаку
            i += 3;
        } else {
            i++;
        }
    }

    return replacements;
}

/**
 * Выполняет полный анализ двумерного массива
 * @param {number[][]} array - двумерный массив для анализа
 * @returns {object} объект с результатами анализа
 */
function analyzeArray(array) {
    const minValuePosition = findMinValuePosition(array);
    const rowAnalysis = [];

    for (let i = 0; i < array.length; i++) {
        rowAnalysis.push({
            rowIndex: i,
            smallestPositive: findSmallestPositive(array[i]),
            minReplacements: countMinReplacements(array[i])
        });
    }

    return {
        minValue: minValuePosition,
        rows: rowAnalysis
    };
}

export {
    findMinValuePosition,
    findSmallestPositive,
    areSameSign,
    countMinReplacements,
    analyzeArray
};

