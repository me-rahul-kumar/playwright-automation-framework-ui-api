
import fs from 'fs';
import path from 'path';

/**
 * FileUtils
 * ------------------------------------------------------------------
 * Purpose:
 *     Provides reusable file and directory operations.
 *
 * Where to use:
 *     - UI automation: File upload and download validation
 *     - API automation: Reading files for multipart requests
 *     - Test data: Reading CSV, JSON and text files
 *     - Framework: Creating directories and checking files
 *
 * Location:
 *     utils/common/fileUtils.ts
 */

export class FileUtils {

    /**
     * Checks whether a file exists.
     *
     * Use case:
     *     Verify whether a downloaded file exists.
     *
     * Example:
     *     FileUtils.fileExists('./downloads/report.pdf');
     */
    static fileExists(filePath: string): boolean {
        return fs.existsSync(path.resolve(filePath));
    }


    /**
     * Reads a text file and returns its content.
     *
     * Use case:
     *     Reading text files, logs or test data.
     *
     * Example:
     *     const data = FileUtils.readFile('./test-data/data.txt');
     */
    static readFile(filePath: string): string {
        return fs.readFileSync(
            path.resolve(filePath),
            'utf-8'
        );
    }


    /**
     * Writes content into a file.
     *
     * Creates the file if it doesn't exist.
     *
     * Use case:
     *     Saving logs or generated test data.
     *
     * Example:
     *     FileUtils.writeFile('./logs/test.log', 'Test passed');
     */
    static writeFile(filePath: string, content: string): void {
        const absolutePath = path.resolve(filePath);

        fs.mkdirSync(path.dirname(absolutePath), {
            recursive: true
        });

        fs.writeFileSync(absolutePath, content, 'utf-8');
    }


    /**
     * Appends content to an existing file.
     *
     * Use case:
     *     Adding execution details to a log file.
     *
     * Example:
     *     FileUtils.appendFile('./logs/test.log', 'API test passed');
     */
    static appendFile(filePath: string, content: string): void {
        const absolutePath = path.resolve(filePath);

        fs.mkdirSync(path.dirname(absolutePath), {
            recursive: true
        });

        fs.appendFileSync(absolutePath, content + '\n', 'utf-8');
    }


    /**
     * Creates a directory if it doesn't already exist.
     *
     * Use case:
     *     Creating download or report folders.
     *
     * Example:
     *     FileUtils.createDirectory('./downloads');
     */
    static createDirectory(directoryPath: string): void {
        fs.mkdirSync(path.resolve(directoryPath), {
            recursive: true
        });
    }


    /**
     * Deletes a file if it exists.
     *
     * Use case:
     *     Removing old downloaded files before execution.
     *
     * Example:
     *     FileUtils.deleteFile('./downloads/report.pdf');
     */
    static deleteFile(filePath: string): void {
        const absolutePath = path.resolve(filePath);

        if (fs.existsSync(absolutePath) &&
            fs.statSync(absolutePath).isFile()) {
            fs.unlinkSync(absolutePath);
        }
    }


    /**
     * Returns the file name from a complete path.
     *
     * Example:
     *     FileUtils.getFileName('./downloads/report.pdf');
     *
     * Result:
     *     report.pdf
     */
    static getFileName(filePath: string): string {
        return path.basename(filePath);
    }


    /**
     * Returns the file extension.
     *
     * Example:
     *     FileUtils.getFileExtension('./downloads/report.pdf');
     *
     * Result:
     *     .pdf
     */
    static getFileExtension(filePath: string): string {
        return path.extname(filePath);
    }


    /**
     * Returns all file names inside a directory.
     *
     * Use case:
     *     Checking downloaded files or generated reports.
     *
     * Example:
     *     FileUtils.getFiles('./downloads');
     */
    static getFiles(directoryPath: string): string[] {
        return fs.readdirSync(path.resolve(directoryPath), {
            withFileTypes: true
        })
        .filter(entry => entry.isFile())
        .map(entry => entry.name);
    }
}
