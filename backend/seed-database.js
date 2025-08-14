const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// Create a new pool with explicit configuration
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'school_mgmt',
  password: 'postgres',
  port: 5432,
});

async function runSeed() {
  let client;
  try {
    console.log('🌱 Starting database seeding...');
    
    // Test connection first
    client = await pool.connect();
    console.log('✅ Database connection successful');
    
    // Read seed files
    const classesSectionsSeed = fs.readFileSync(
      path.join(__dirname, '../seed_db/seed-classes-sections.sql'), 
      'utf8'
    );
    
    const sampleDataSeed = fs.readFileSync(
      path.join(__dirname, '../seed_db/seed-sample-data.sql'), 
      'utf8'
    );
    
    console.log('📖 Seed files loaded successfully');
    
    // Execute classes and sections seed
    console.log('🏫 Seeding classes and sections...');
    await client.query(classesSectionsSeed);
    console.log('✅ Classes and sections seeded successfully');
    
    // Execute sample data seed
    console.log('👥 Seeding sample data...');
    await client.query(sampleDataSeed);
    console.log('✅ Sample data seeded successfully');
    
    console.log('🎉 Database seeding completed successfully!');
    
  } catch (error) {
    console.error('❌ Error during seeding:', error.message);
    console.error('Stack trace:', error.stack);
  } finally {
    if (client) {
      client.release();
    }
    await pool.end();
  }
}

// Run the seed
runSeed();
