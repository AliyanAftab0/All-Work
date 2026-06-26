const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const items = [
  { title: 'Ivory Drape', category: 'Modern Ensemble', image: '/gallery/ivory-drape.png', description: 'A fluid ivory silhouette with intricate hand-embroidery.' },
  { title: 'Lace Silhouette', category: 'Bridal Couture', image: '/gallery/lace-silhouette.png', description: 'A delicate lace-worked gown for the modern bride.' },
  { title: 'Noire Suit', category: 'Formal Wear', image: '/gallery/noire-suit.png', description: 'Commanding attention with structured noire tailoring.' },
  { title: 'Silk Overlay', category: 'Festive Wear', image: '/gallery/silk-overlay.png', description: 'Pure silk layers meeting heritage craftsmanship.' },
  { title: 'Velvet Couture', category: 'Evening Wear', image: '/gallery/velvet-couture.png', description: 'Deep velvet textures for a regal evening presence.' }
];

async function seed() {
  const client = await pool.connect();
  try {
    console.log('Clearing existing projects...');
    await client.query('DELETE FROM projects');
    
    console.log('Seeding new gallery items...');
    for (const item of items) {
      await client.query(
        'INSERT INTO projects (title, category, image, description) VALUES ($1, $2, $3, $4)',
        [item.title, item.category, item.image, item.description]
      );
    }
    console.log('Seeding completed successfully!');
  } catch (err) {
    console.error('Seeding failed:', err);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
