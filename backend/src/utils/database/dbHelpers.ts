/**
 * @summary
 * Database connection and query execution utilities.
 * Provides connection pooling and standardized query execution patterns.
 *
 * @module utils/database/dbHelpers
 */

import sql from 'mssql';
import { config } from '@/config';

let pool: sql.ConnectionPool | null = null;

/**
 * @enum ExpectedReturn
 * @description Defines expected return types for database operations
 */
export enum ExpectedReturn {
  None = 'None',
  Single = 'Single',
  Multi = 'Multi',
}

/**
 * @interface IRecordSet
 * @description Generic record set interface
 */
export interface IRecordSet<T = any> {
  [key: string]: any;
}

/**
 * @function getPool
 * @description Gets or creates database connection pool
 *
 * @returns {Promise<sql.ConnectionPool>} Database connection pool
 *
 * @throws {Error} When connection fails
 */
export async function getPool(): Promise<sql.ConnectionPool> {
  if (!pool) {
    pool = await sql.connect(config.database);
    console.log('Database connection pool created');
  }
  return pool;
}

/**
 * @function dbRequest
 * @description Executes stored procedure with parameters
 *
 * @param {string} procedure - Stored procedure name with schema
 * @param {object} parameters - Procedure parameters
 * @param {ExpectedReturn} expectedReturn - Expected return type
 * @param {sql.Transaction} transaction - Optional transaction
 * @param {string[]} resultSetNames - Optional result set names for Multi return
 *
 * @returns {Promise<any>} Query results based on expectedReturn type
 *
 * @throws {Error} When query execution fails
 */
export async function dbRequest(
  procedure: string,
  parameters: { [key: string]: any } = {},
  expectedReturn: ExpectedReturn = ExpectedReturn.None,
  transaction?: sql.Transaction,
  resultSetNames?: string[]
): Promise<any> {
  const currentPool = await getPool();
  const request = transaction ? new sql.Request(transaction) : currentPool.request();

  Object.keys(parameters).forEach((key) => {
    request.input(key, parameters[key]);
  });

  const result = await request.execute(procedure);

  switch (expectedReturn) {
    case ExpectedReturn.Single:
      return result.recordset[0] || null;

    case ExpectedReturn.Multi:
      if (resultSetNames && resultSetNames.length > 0) {
        const namedResults: { [key: string]: IRecordSet } = {};
        resultSetNames.forEach((name, index) => {
          namedResults[name] = result.recordsets[index] || [];
        });
        return namedResults;
      }
      return result.recordsets;

    case ExpectedReturn.None:
    default:
      return result;
  }
}

/**
 * @function closePool
 * @description Closes database connection pool
 *
 * @returns {Promise<void>}
 */
export async function closePool(): Promise<void> {
  if (pool) {
    await pool.close();
    pool = null;
    console.log('Database connection pool closed');
  }
}
