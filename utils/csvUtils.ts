
/**
 * CsvUtils
 * ------------------------------------------------------------------
 * Purpose:
 *     Provides reusable methods to read and write CSV files.
 *
 * Why do we need this?
 *     - Read UI automation test data from CSV.
 *     - Read API request data from CSV.
 *     - Support data-driven testing.
 *     - Convert CSV records into JavaScript objects.
 *     - Export test execution results into CSV.
 *
 * Packages:
 *     npm install csv-parse csv-stringify
 *
 * Location:
 *     utils/common/csvUtils.ts
 */

import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';

export class CsvUtils {

    /**
     * Reads a CSV file and returns records as JSON objects.
     *
     * Example CSV:
     *
     * name,email,role
     * Rahul,rahul@test.com,admin
     * John,john@test.com,user
     *
     * Result:
     *
     * [
     *   { name: 'Rahul', email: 'rahul@test.com', role: 'admin' },
     *   { name: 'John', email: 'john@test.com', role: 'user' }
     * ]
     *
     * Use when:
     *     Reading multiple test records from CSV.
     */
    static readCsv<T = Record<string, string>>(
        filePath: string
    ): T[] {

        const absolutePath = path.resolve(filePath);

        const fileContent = fs.readFileSync(
            absolutePath,
            'utf-8'
        );

        return parse(fileContent, {
            columns: true,
            skip_empty_lines: true,
            trim: true,
            bom: true
        }) as T[];
    }


    /**
     * Reads CSV data without treating the first row as headers.
     *
     * Result:
     *     [
     *       ['Rahul', 'rahul@test.com', 'admin'],
     *       ['John', 'john@test.com', 'user']
     *     ]
     *
     * Use when:
     *     CSV files do not contain column headers.
     */
    static readCsvWithoutHeaders(
        filePath: string
    ): string[][] {

        const absolutePath = path.resolve(filePath);

        const fileContent = fs.readFileSync(
            absolutePath,
            'utf-8'
        );

        return parse(fileContent, {
            skip_empty_lines: true,
            trim: true,
            bom: true
        });
    }


    /**
     * Writes JavaScript objects into a CSV file.
     *
     * Use when:
     *     Exporting API/UI execution results.
     *     Creating dynamic CSV test data.
     */
    static writeCsv(
        filePath: string,
        data: Record<string, unknown>[]
    ): void {

        const absolutePath = path.resolve(filePath);

        fs.mkdirSync(path.dirname(absolutePath), {
            recursive: true
        });

        const csvContent = stringify(data, {
            header: true
        });

        fs.writeFileSync(
            absolutePath,
            csvContent,
            'utf-8'
        );
    }


    /**
     * Appends new records to an existing CSV file.
     *
     * If the file does not exist, creates it with headers.
     *
     * Use when:
     *     Adding execution records to a CSV report.
     */
    static appendCsv(
        filePath: string,
        data: Record<string, unknown>[]
    ): void {

        const absolutePath = path.resolve(filePath);

        fs.mkdirSync(path.dirname(absolutePath), {
            recursive: true
        });

        const fileExists = fs.existsSync(absolutePath);

        const csvContent = stringify(data, {
            header: !fileExists
        });

        fs.appendFileSync(
            absolutePath,
            csvContent,
            'utf-8'
        );
    }


    /**
     * Returns the total number of data records in a CSV file.
     *
     * Header row is excluded.
     *
     * Use when:
     *     Checking the number of test data records.
     */
    static getRecordCount(filePath: string): number {

        return this.readCsv(filePath).length;
    }
}
