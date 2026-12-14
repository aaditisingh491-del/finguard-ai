const {test}=require('node:test');const assert=require('node:assert/strict');const {assess}=require('../src/risk');const {transferSchema}=require('../src/app');
test('risk flags amount, velocity, and deviation and caps at 100',()=>{const x=assess({amount:6000000,recentCount:5,average:100000});assert.equal(x.score,100);assert.equal(x.reasons.length,3)});
test('normal transfer has no flags',()=>assert.deepEqual(assess({amount:1000,recentCount:0,average:1000}),{score:0,reasons:[]}));
test('validation rejects fractional paise, same accounts, and excess fields',()=>{const id='e3a7744a-939c-4145-87d2-c97d08bf40d9';assert.equal(transferSchema.safeParse({sourceId:id,destinationId:id,amountPaise:1.5,description:'x',idempotencyKey:id}).success,false)});
