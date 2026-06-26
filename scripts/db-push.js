const { execSync } = require('child_process');

const DATABASE_URL="postgresql://neondb_owner:npg_pZSOi2lHUY7Q@ep-shy-bar-ah2t1h8y-pooler.c-3.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";

try {
  console.log('Pushing schema to DB...');
  execSync(`npx prisma db push`, { 
    stdio: 'inherit',
    env: { ...process.env, DATABASE_URL }
  });
  console.log('Generating client...');
  execSync(`npx prisma generate`, { 
    stdio: 'inherit',
    env: { ...process.env, DATABASE_URL }
  });
  console.log('Done!');
} catch (error) {
  console.error('Failed:', error);
  process.exit(1);
}
