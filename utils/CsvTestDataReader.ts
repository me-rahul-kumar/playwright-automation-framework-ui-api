import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'csv-parse/sync';

// 1. Define the columns for each CSV file (enables strict IDE autocomplete)
export interface UserCsv {
  userName: string;
  password: string;
  role: string;
}

export interface ProductCsv {
  sku: string;
  productName: string;
  price: string;
}

// 2. Register all CSV files in one central map (alias -> file path)
const csvFilePaths = {
  users: 'testdata/users.csv',
  products: 'testdata/products.csv',
} as const;

// 3. Link each alias to its column type
interface CsvSchemaMap {
  users: UserCsv;
  products: ProductCsv;
}

export type CsvFileName = keyof CsvSchemaMap;

export class CsvTestDataReader {
  private static cache: Partial<Record<CsvFileName, any[]>> = {};

  private static loadCsv<F extends CsvFileName>(fileName: F): CsvSchemaMap[F][] {
    if (!this.cache[fileName]) {
      const fullPath = path.resolve(process.cwd(), csvFilePaths[fileName]);
      const content = fs.readFileSync(fullPath, 'utf-8');
      this.cache[fileName] = parse(content, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
      });
    }
    return this.cache[fileName]!;
  }

  /**
   * Fetches a single cell value by file name, row index, and column name.
   * Full autocomplete on both `fileName` and `columnName`!
   */
  public static getData<
    F extends CsvFileName,
    K extends keyof CsvSchemaMap[F]
  >(fileName: F, rowIndex: number, columnName: K): CsvSchemaMap[F][K] {
    const rows = this.loadCsv(fileName);
    if (!rows[rowIndex]) {
      throw new Error(`Row ${rowIndex} not found in CSV "${fileName}"`);
    }
    return rows[rowIndex][columnName];
  }

  /**
   * Fetches all rows of a CSV file (for data-driven loops), with typed columns.
   */
  public static getAllRows<F extends CsvFileName>(fileName: F): CsvSchemaMap[F][] {
    return this.loadCsv(fileName);
  }
}
