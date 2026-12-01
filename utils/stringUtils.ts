/**
 * StringUtils
 *
 * Purpose:
 * Provides reusable string manipulation and validation methods
 * for UI and API automation.
 *
 * Why:
 * Avoids repeating common string operations across test cases,
 * page objects, API services, and test-data preparation.
 *
 * Usage:
 * import { StringUtils } from '../utils/common/stringUtils';
 */

export class StringUtils {

    /**
     * Removes leading and trailing spaces.
     *
     * Example:
     * "  Playwright  " -> "Playwright"
     */
    static trim(value: string): string {
        return value.trim();
    }

    /**
     * Converts a string into lowercase.
     *
     * Example:
     * "PLAYWRIGHT" -> "playwright"
     */
    static toLowerCase(value: string): string {
        return value.toLowerCase();
    }

    /**
     * Converts a string into uppercase.
     *
     * Example:
     * "playwright" -> "PLAYWRIGHT"
     */
    static toUpperCase(value: string): string {
        return value.toUpperCase();
    }

    /**
     * Checks whether a string is empty or contains only spaces.
     *
     * Example:
     * ""       -> true
     * "   "    -> true
     * "Hello"  -> false
     */
    static isEmpty(value: string | null | undefined): boolean {
        return value == null || value.trim().length === 0;
    }

    /**
     * Checks whether a string contains another string.
     *
     * Example:
     * contains("Playwright Automation", "Automation") -> true
     */
    static contains(value: string, searchText: string): boolean {
        return value.includes(searchText);
    }

    /**
     * Removes all spaces from a string.
     *
     * Example:
     * "Playwright Automation" -> "PlaywrightAutomation"
     */
    static removeSpaces(value: string): string {
        return value.replace(/\s+/g, '');
    }

    /**
     * Replaces all occurrences of a specified text.
     *
     * Example:
     * replaceAll("Hello World", "World", "Playwright")
     * -> "Hello Playwright"
     */
    static replaceAll(
        value: string,
        searchText: string,
        replacement: string
    ): string {
        return value.replaceAll(searchText, replacement);
    }

    /**
     * Converts a string into a URL-friendly slug.
     *
     * Example:
     * "Playwright Automation Framework"
     * -> "playwright-automation-framework"
     */
    static toSlug(value: string): string {
        return value
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
    }

    /**
     * Masks sensitive text.
     *
     * Example:
     * mask("9876543210", 4) -> "******3210"
     */
    static mask(value: string, visibleChars: number = 4): string {
        const visible = Math.max(0, Math.min(visibleChars, value.length));

        return '*'.repeat(value.length - visible) + value.slice(-visible);
    }

    /**
     * Capitalizes the first character of a string.
     *
     * Example:
     * "playwright" -> "Playwright"
     */
    static capitalize(value: string): string {
        if (!value) return '';

        return value.charAt(0).toUpperCase() + value.slice(1);
    }

    /**
     * Checks whether a string matches a regular expression.
     *
     * Example:
     * isMatch("12345", /^\d+$/) -> true
     */
    static isMatch(value: string, pattern: RegExp): boolean {
        return pattern.test(value);
    }
}