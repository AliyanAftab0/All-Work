const { Client } = require('pg');

const client = new Client({
  connectionString: "postgresql://neondb_owner:npg_pZSOi2lHUY7Q@ep-shy-bar-ah2t1h8y-pooler.c-3.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
  ssl: { rejectUnauthorized: false }
});

const schema = `
CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO settings (key, value) VALUES ('delivery_charge', '500') ON CONFLICT (key) DO NOTHING;
insert into settings (key, value) values ('free_delivery_threshold', '15000') on CONFLICT (key) DO NOTHING;
`;

async function migrate() {
  try {
    await client.connect();
    await client.query(schema);
    console.log('Settings schema applied');
    await client.end();
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}

migrate();
