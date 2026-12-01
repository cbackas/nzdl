// Table types for Kysely. Keep in sync with the migrations in ./migrations.

export interface DB {
  settings: SettingsTable;
}

/** App-wide key/value pairs. */
export interface SettingsTable {
  key: string;
  value: string;
}
