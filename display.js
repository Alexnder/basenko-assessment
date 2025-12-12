/**
 * Функции для форматирования и вывода данных
 */

/**
 * Форматирует число с выравниванием по правому краю
 * @param {number} num - число для форматирования
 * @param {number} width - ширина поля (по умолчанию 4)
 * @returns {string} отформатированное число
 */
function formatNumber(num, width = 4) {
    const str = num.toString();
    return str.padStart(width, ' ');
}

/**
 * Создает разделительную линию
 * @param {string} char - символ для повторения
 * @param {number} length - длина линии
 * @returns {string} разделительная линия
 */
function createSeparator(char, length) {
    return char.repeat(length);
}

/**
 * Выводит заголовок таблицы с номерами столбцов
 * @param {number} colCount - количество столбцов
 */
function displayTableHeader(colCount) {
    let header = '     ';
    for (let j = 0; j < colCount; j++) {
        header += formatNumber(j) + ' ';
    }
    console.log(header);
    console.log('     ' + createSeparator('-', colCount * 5));
}

/**
 * Выводит одну строку массива с форматированием и анализом
 * @param {number[]} row - строка массива
 * @param {number} rowIndex - индекс строки
 * @param {boolean} isMinRow - является ли строка строкой с минимальным значением
 * @param {number} minValue - минимальное значение (для отображения в метке)
 * @param {number|null} smallestPositive - наименьшее положительное число в строке
 * @param {number} minReplacements - минимальное количество замен
 */
function displayArrayRow(row, rowIndex, isMinRow = false, minValue = null, smallestPositive = null, minReplacements = 0) {
    let rowStr = `${rowIndex.toString().padStart(2, ' ')} | `;

    // Добавляем числа строки
    for (let j = 0; j < row.length; j++) {
        rowStr += formatNumber(row[j]) + ' ';
    }

    // Добавляем анализ строки
    rowStr += ' - ';
    rowStr += `min positive: ${smallestPositive !== null ? smallestPositive.toString().padEnd(4) : 'none'}`;
    rowStr += `, required substitutions: ${minReplacements}`;

    // Помечаем строку с минимальным значением
    if (isMinRow) {
        rowStr += ' ⭐';
    }

    console.log(rowStr);
}

/**
 * Выводит двумерный массив в виде таблицы с анализом
 * @param {number[][]} array - двумерный массив
 * @param {object} analysisResult - результат анализа массива
 */
function displayArray(array, analysisResult) {
    const { minValue, rows: rowsAnalysis } = analysisResult;
    const rows = array.length;
    const cols = array[0]?.length || 0;

    console.log(createSeparator('=', 120));
    console.log();

    displayTableHeader(cols);

    for (let i = 0; i < rows; i++) {
        const rowAnalysis = rowsAnalysis[i];
        displayArrayRow(
            array[i],
            i,
            i === minValue.rowIndex,
            minValue.value,
            rowAnalysis.smallestPositive,
            rowAnalysis.minReplacements
        );
    }

    console.log();
}

/**
 * Выводит легенду
 */
function displayLegend() {
    console.log(createSeparator('=', 120));
    console.log('  ⭐ - строка, содержащая минимальное число во всем массиве');
    console.log('  min positive - наименьшее положительное число в строке ("none" если отсутствует)');
    console.log('  required substitutions - минимальное кол-во замен для избежания 3-х подряд');
    console.log('     одинаковых по знаку (положительных или отрицательных) чисел');
    console.log(createSeparator('=', 120));
}

/**
 * Выводит полный отчет с массивом и анализом
 * @param {number[][]} array - двумерный массив
 * @param {object} analysisResult - результат анализа массива
 */
function displayFullReport(array, analysisResult) {
    displayArray(array, analysisResult);
    displayLegend();
}

export {
    formatNumber,
    createSeparator,
    displayTableHeader,
    displayArrayRow,
    displayArray,
    displayLegend,
    displayFullReport
};

