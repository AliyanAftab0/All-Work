const { Client } = require('pg');

const client = new Client({
  connectionString: "postgresql://neondb_owner:npg_pZSOi2lHUY7Q@ep-shy-bar-ah2t1h8y-pooler.c-3.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
  ssl: { rejectUnauthorized: false }
});

const products = [
  {
    name: "Midnight Silk Gown",
    price: 45000,
    category: "Bridal Wear",
    type: "UNSTITCHED",
    is_stitched: false,
    description: "Hand-embroidered silk gown with intricate silver thread work. Perfect for high-end bridal events.",
    images: ["https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000&auto=format&fit=crop"]
  },
  {
    name: "Noir Velvet Suit",
    price: 12500,
    category: "Modern Suits",
    type: "READY_MADE",
    is_stitched: true,
    description: "Deep noir velvet suit with a tailored silhouette. Statement piece for winter formals.",
    images: ["https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop"]
  },
  {
    name: "Ivory Lace Ensemble",
    price: 8500,
    category: "Simple Suits",
    type: "UNSTITCHED",
    is_stitched: false,
    description: "Breathable ivory lace fabric for a delicate and sophisticated look.",
    images: ["https://images.unsplash.com/photo-1566206091558-7f218b696731?q=80&w=1000&auto=format&fit=crop"]
  },
  {
    name: "Structured Wool Coat",
    price: 18000,
    category: "Modern Suits",
    type: "READY_MADE",
    is_stitched: true,
    description: "Precision-tailored wool coat. The pinnacle of atelier craftsmanship.",
    images: ["https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop"]
  }
];

async function seed() {
  try {
    await client.connect();
    console.log('Connected to DB');
    
    for (const p of products) {
      const slug = p.name.toLowerCase().replace(/ /g, '-') + '-' + Math.random().toString(36).substring(7);
      await client.query(
        `INSERT INTO products (name, slug, description, price, stock, type, images, category, is_stitched)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [p.name, slug, p.description, p.price, 10, p.type, p.images, p.category, p.is_stitched]
      );
    }
    
    console.log('Seeding completed');
    await client.end();
  } catch (e) {
    console.error('Seeding failed:', e);
    process.exit(1);
  }
}

seed();
