/**
 * DateUtils
 * ------------------------------------------------------------------
 * Purpose:
 *     Provides reusable date/time functions for UI and API automation.
 *
 * Why do we need this?
 *     Tests frequently need dates for:
 *       - Creating test data
 *       - Setting date fields in UI
 *       - API request payloads
 *       - Validating response dates
 *       - Generating unique test data
 *       - Date calculations such as today, tomorrow, or past dates
 *
 * Location:
 *     utils/common/dateUtils.ts
 *
 * Example:
 *     import { DateUtils } from '../../utils/common/dateUtils';
 *
 *     const today = DateUtils.getToday();
 */

export class DateUtils {

    /**
     * Returns today's date in YYYY-MM-DD format.
     *
     * Example:
     *     2026-11-30
     *
     * Use when:
     *     - API payload requires a date
     *     - UI date field requires today's date
     *     - You need to compare a date without time
     */
    static getToday(): string {
        return new Date().toISOString().split('T')[0];
    }


    /**
     * Returns tomorrow's date in YYYY-MM-DD format.
     *
     * Example:
     *     If today = 2026-11-30
     *     Result = 2026-12-01
     *
     * Use when:
     *     - Creating future-dated test data
     *     - Testing appointment/booking functionality
     *     - Testing due dates
     */
    static getTomorrow(): string {

        const date = new Date();

        date.setDate(date.getDate() + 1);

        return date.toISOString().split('T')[0];
    }


    /**
     * Returns yesterday's date in YYYY-MM-DD format.
     *
     * Example:
     *     If today = 2026-11-30
     *     Result = 2026-11-29
     *
     * Use when:
     *     - Testing past dates
     *     - Testing date validation
     *     - Creating historical test data
     */
    static getYesterday(): string {

        const date = new Date();

        date.setDate(date.getDate() - 1);

        return date.toISOString().split('T')[0];
    }


    /**
     * Returns a date after the specified number of days.
     *
     * Example:
     *     DateUtils.addDays(5)
     *
     *     If today = 2026-11-30
     *     Result = 2026-12-05
     *
     * Use when:
     *     - Creating future dates
     *     - Testing expiry dates
     *     - Testing delivery dates
     *     - Testing booking dates
     */
    static addDays(days: number): string {

        const date = new Date();

        date.setDate(date.getDate() + days);

        return date.toISOString().split('T')[0];
    }


    /**
     * Returns a date before the specified number of days.
     *
     * Example:
     *     DateUtils.subtractDays(5)
     *
     *     If today = 2026-11-30
     *     Result = 2026-11-25
     *
     * Use when:
     *     - Testing historical records
     *     - Testing expiry scenarios
     *     - Testing date range filters
     */
    static subtractDays(days: number): string {

        const date = new Date();

        date.setDate(date.getDate() - days);

        return date.toISOString().split('T')[0];
    }


    /**
     * Returns the current date and time as an ISO string.
     *
     * Example:
     *     2026-11-30T16:35:18.000Z
     *
     * Use when:
     *     - API payload requires timestamp
     *     - Creating audit data
     *     - Logging test execution time
     *     - Generating timestamp-based test data
     */
    static getCurrentTimestamp(): string {
        return new Date().toISOString();
    }


    /**
     * Returns the current Unix timestamp in milliseconds.
     *
     * Example:
     *     1796056518000
     *
     * Use when:
     *     - You need a unique numeric value
     *     - Creating unique test data
     *     - Generating IDs for test data
     */
    static getTimestamp(): number {
        return Date.now();
    }


    /**
     * Formats a Date object into the specified format.
     *
     * Supported tokens:
     *
     *     YYYY = Year
     *     MM   = Month
     *     DD   = Day
     *
     * Example:
     *
     *     DateUtils.formatDate(new Date(), 'DD/MM/YYYY')
     *
     *     Result:
     *     30/11/2026
     *
     * Use when:
     *     - UI displays date in a specific format
     *     - You need to compare UI date values
     *     - Test data requires a specific date format
     */
    static formatDate(
        date: Date,
        format: string
    ): string {

        const year = date.getFullYear();

        const month = String(
            date.getMonth() + 1
        ).padStart(2, '0');

        const day = String(
            date.getDate()
        ).padStart(2, '0');

        return format
            .replace('YYYY', String(year))
            .replace('MM', month)
            .replace('DD', day);
    }
}