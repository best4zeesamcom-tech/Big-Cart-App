// config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log('⏳ Connecting to MongoDB Atlas...');
    
    // Note: useNewUrlParser and useUnifiedTopology are no longer needed in Mongoose 6+
    const conn = await mongoose.connect(process.env.MONGO_URI);
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    
  } catch (error) {
    console.error(`❌ MongoDB Connection Error:`);
    console.error(`   ${error.message}`);
    
    // Specific error handling
    if (error.message.includes('whitelist')) {
      console.error('\n🔴 IMPORTANT: IP Whitelist Issue!');
      console.error('   1. Go to https://cloud.mongodb.com');
      console.error('   2. Click on "Network Access"');
      console.error('   3. Click "Add IP Address"');
      console.error('   4. Add your current IP or 0.0.0.0/0 (for testing)');
      console.error(`   Your current IP: Check on https://whatismyip.com`);
    }
    
    process.exit(1);
  }
};

module.exports = connectDB;