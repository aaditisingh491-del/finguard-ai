require('dotenv').config();const {createPool}=require('./db');const {createApp}=require('./app');
if(!process.env.JWT_SECRET || process.env.JWT_SECRET.length<32)throw new Error('JWT_SECRET must be at least 32 characters');
const pool=createPool();const server=createApp(pool).listen(process.env.PORT||3000,()=>console.log('FinGuard listening'));for(const signal of ['SIGTERM','SIGINT'])process.on(signal,()=>server.close(()=>pool.end().finally(()=>process.exit(0))));
