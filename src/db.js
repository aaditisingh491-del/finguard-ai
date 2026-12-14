const {Pool}=require('pg');
const fs=require('fs'); const path=require('path');
function createPool(connectionString=process.env.DATABASE_URL){
 if(!connectionString) throw new Error('DATABASE_URL is required');
 const url=new URL(connectionString);
 for(const key of ['sslmode','sslrootcert','sslcert','sslkey']) if(url.searchParams.has(key)) throw new Error(`Remove ${key} from DATABASE_URL; configure TLS with DB_SSL_CA instead`);
 const caPath=process.env.DB_SSL_CA || (/\.(supabase\.com|supabase\.co)$/.test(url.hostname)?path.join(__dirname,'../certs/supabase-ca.crt'):'');
 return new Pool({connectionString,ssl:{rejectUnauthorized:true,...(caPath?{ca:fs.readFileSync(caPath,'utf8')}:{})},connectionTimeoutMillis:10000,max:5});
}
module.exports={createPool};
