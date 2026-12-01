/**
 * JsonUtils
 * ------------------------------------------------------------------
 * Purpose:
 *     Provides reusable utility methods for working with JSON data.
 *
 * Why do we need this?
 *     UI and API automation frequently work with JSON for:
 *       - API request payloads
 *       - API response data
 *       - Test data files
 *       - Configuration files
 *       - Creating modified copies of test data
 *
 * Location:
 *     utils/common/jsonUtils.ts
 *
 * Example:
 *     import { JsonUtils } from '../../utils/common/jsonUtils';
 */

import fs from 'fs';
import path from 'path';

export class JsonUtils {

    /**
     * Reads a JSON file and returns its content as an object.
     *
     * Example JSON:
     *
     * {
     *     "username": "testuser",
     *     "role": "admin"
     * }
     *
     * Usage:
     *
     * const user = JsonUtils.readJson<User>('test-data/user.json');
     *
     * Use when:
     *     - Test data is stored in JSON files
     *     - API payloads are maintained as JSON files
     *     - Configuration data needs to be loaded
     */
    static readJson<T>(filePath: string): T {

        const absolutePath = path.resolve(filePath);

        const fileContent = fs.readFileSync(
            absolutePath,
            'utf-8'
        );

        return JSON.parse(fileContent) as T;
    }


    /**
     * Writes an object to a JSON file.
     *
     * The file is formatted with indentation so that it remains
     * readable by developers.
     *
     * Usage:
     *
     * JsonUtils.writeJson(
     *     'test-data/generated-user.json',
     *     userData
     * );
     *
     * Use when:
     *     - You need to save generated test data
     *     - You need to create JSON files during test execution
     *     - You want to store API response data for debugging
     */
    static writeJson(
        filePath: string,
        data: unknown
    ): void {

        const absolutePath = path.resolve(filePath);

        fs.writeFileSync(
            absolutePath,
            JSON.stringify(data, null, 2),
            'utf-8'
        );
    }


    /**
     * Converts a JavaScript object into a JSON string.
     *
     * Usage:
     *
     * const json = JsonUtils.toJson(payload);
     *
     * Use when:
     *     - You need JSON string representation
     *     - Logging JSON data
     *     - Sending data to a system that expects a JSON string
     */
    static toJson(data: unknown): string {

        return JSON.stringify(data, null, 2);
    }


    /**
     * Converts a JSON string into a JavaScript object.
     *
     * Usage:
     *
     * const data = JsonUtils.fromJson<User>(jsonString);
     *
     * Use when:
     *     - An API or file returns JSON as a string
     *     - You need to work with JSON string data
     */
    static fromJson<T>(jsonString: string): T {

        return JSON.parse(jsonString) as T;
    }


    /**
     * Creates a deep copy of a JSON-compatible object.
     *
     * This prevents changes made to the copied object from affecting
     * the original object.
     *
     * Example:
     *
     * const originalUser = {
     *     name: 'Rahul',
     *     role: 'user'
     * };
     *
     * const adminUser = JsonUtils.clone(originalUser);
     *
     * adminUser.role = 'admin';
     *
     * Use when:
     *     - You have a base API payload
     *     - Multiple tests need slightly different payloads
     *     - You don't want to modify the original test data
     */
    static clone<T>(data: T): T {

        return JSON.parse(
            JSON.stringify(data)
        ) as T;
    }


    /**
     * Checks whether a file contains valid JSON.
     *
     * Returns:
     *     true  -> valid JSON
     *     false -> invalid JSON
     *
     * Usage:
     *
     * if (JsonUtils.isValidJson(jsonString)) {
     *     // continue processing
     * }
     */
    static isValidJson(jsonString: string): boolean {

        try {

            JSON.parse(jsonString);

            return true;

        } catch {

            return false;
        }
    }
}