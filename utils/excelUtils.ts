
/**
 * ExcelUtils
 * ------------------------------------------------------------------
 * Purpose:
 *     Provides reusable methods to read and write Excel files.
 *
 * Why do we need this?
 *     - Read UI automation test data from Excel.
 *     - Read API request data from Excel.
 *     - Fetch records from specific worksheets.
 *     - Write test execution results into Excel.
 *     - Update existing Excel cell values.
 *
 * Package:
 *     npm install xlsx
 *
 * Location:
 *     utils/common/excelUtils.ts
 */

import * as XLSX from 'xlsx';
import fs from 'fs';
import path from 'path';

export class ExcelUtils {

    /**
     * Reads an Excel worksheet and returns all rows as JSON objects.
     *
     * Example:
     *     ExcelUtils.readSheet('./test-data/users.xlsx', 'Users');
     *
     * Excel:
     *     | name  | email           | role  |
     *     | Rahul | rahul@test.com  | admin |
     *
     * Result:
     *     [
     *       {
     *         name: 'Rahul',
     *         email: 'rahul@test.com',
     *         role: 'admin'
     *       }
     *     ]
     *
     * Use when:
     *     Reading multiple test records from Excel.
     */
    static readSheet<T = Record<string, unknown>>(
        filePath: string,
        sheetName: string
    ): T[] {

        const workbook = XLSX.readFile(path.resolve(filePath));

        const worksheet = workbook.Sheets[sheetName];

        if (!worksheet) {
            throw new Error(`Worksheet '${sheetName}' not found`);
        }

        return XLSX.utils.sheet_to_json<T>(worksheet);
    }


    /**
     * Returns all worksheet names from an Excel file.
     *
     * Use when:
     *     You need to identify available worksheets.
     */
    static getSheetNames(filePath: string): string[] {

        const workbook = XLSX.readFile(path.resolve(filePath));

        return workbook.SheetNames;
    }


    /**
     * Reads data from a particular Excel row.
     *
     * Row number starts from 1.
     *
     * Example:
     *     ExcelUtils.readRow('./test-data/users.xlsx', 'Users', 2);
     *
     * Use when:
     *     You need a specific test record.
     */
    static readRow<T = Record<string, unknown>>(
        filePath: string,
        sheetName: string,
        rowNumber: number
    ): T | undefined {

        const rows = this.readSheet<T>(filePath, sheetName);

        return rows[rowNumber - 2];
    }


    /**
     * Writes JSON data into a new Excel worksheet.
     *
     * Use when:
     *     Creating Excel reports or exporting test results.
     */
    static writeSheet(
        filePath: string,
        sheetName: string,
        data: Record<string, unknown>[]
    ): void {

        const workbook = XLSX.utils.book_new();

        const worksheet = XLSX.utils.json_to_sheet(data);

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            sheetName
        );

        const absolutePath = path.resolve(filePath);

        fs.mkdirSync(path.dirname(absolutePath), {
            recursive: true
        });

        XLSX.writeFile(workbook, absolutePath);
    }


    /**
     * Adds a new worksheet to an existing Excel file.
     *
     * If the file doesn't exist, creates a new workbook.
     *
     * Use when:
     *     Maintaining multiple sheets in one Excel file.
     */
    static addSheet(
        filePath: string,
        sheetName: string,
        data: Record<string, unknown>[]
    ): void {

        const absolutePath = path.resolve(filePath);

        const workbook = fs.existsSync(absolutePath)
            ? XLSX.readFile(absolutePath)
            : XLSX.utils.book_new();

        if (workbook.Sheets[sheetName]) {
            throw new Error(`Worksheet '${sheetName}' already exists`);
        }

        const worksheet = XLSX.utils.json_to_sheet(data);

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            sheetName
        );

        fs.mkdirSync(path.dirname(absolutePath), {
            recursive: true
        });

        XLSX.writeFile(workbook, absolutePath);
    }


    /**
     * Updates an existing cell value.
     *
     * Row and column numbers are 1-based.
     *
     * Example:
     *     ExcelUtils.updateCell(
     *         './test-data/users.xlsx',
     *         'Users',
     *         2,
     *         3,
     *         'active'
     *     );
     *
     * Use when:
     *     Updating test execution status or test data.
     */
    static updateCell(
        filePath: string,
        sheetName: string,
        row: number,
        column: number,
        value: unknown
    ): void {

        const absolutePath = path.resolve(filePath);

        const workbook = XLSX.readFile(absolutePath);

        const worksheet = workbook.Sheets[sheetName];

        if (!worksheet) {
            throw new Error(`Worksheet '${sheetName}' not found`);
        }

        const cellAddress = XLSX.utils.encode_cell({
            r: row - 1,
            c: column - 1
        });

        worksheet[cellAddress] = {
            t: typeof value === 'number' ? 'n' : 's',
            v: value
        };

        const range = XLSX.utils.decode_range(
            worksheet['!ref'] || 'A1'
        );

        range.e.r = Math.max(range.e.r, row - 1);
        range.e.c = Math.max(range.e.c, column - 1);

        worksheet['!ref'] = XLSX.utils.encode_range(range);

        XLSX.writeFile(workbook, absolutePath);
    }
}
