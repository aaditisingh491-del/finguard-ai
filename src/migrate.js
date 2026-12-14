require('dotenv').config(); const fs=require('fs'); const {createPool}=require('./db');
(async()=>{const pool=createPool();try{await pool.query(fs.readFileSync(require('path').join(__dirname,'../migrations/001_init.sql'),'utf8'));console.log('Migration applied');}finally{await pool.end();}})().catch(e=>{console.error(e.message);process.exit(1)});
