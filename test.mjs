import assert from 'node:assert/strict'
import {sample,check} from './docs/policy.mjs'
for(const kind of ['web','worker','job','static']){
  const c=sample(kind)
  assert.deepEqual(check(c),[])
  for(const [field,value] of Object.entries({owners:{},writers:['a','b'],rollback:' ',observed:'old',budget:-1,slo:102,version:2,environment:null,dependencies:42})){
    assert(check({...c,[field]:value}).some(x=>x.id===field),field)
  }
  assert.equal(check({...c,port:null}).some(x=>x.id==='port'),kind==='web')
}
assert(check(null).length)
console.log('All four profiles and negative cases passed')
