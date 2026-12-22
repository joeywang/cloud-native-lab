import {readFileSync} from 'node:fs'
import {check,sample} from './docs/policy.mjs'
const [cmd,arg]=process.argv.slice(2)
try {
  if(cmd==='sample' && ['web','worker','job','static'].includes(arg)) console.log(JSON.stringify(sample(arg),null,2))
  else if(cmd==='check' && arg){
    const errors=check(JSON.parse(readFileSync(arg==='-'?0:arg,'utf8')))
    for(const {id,message} of errors) console.error(`${id}: ${message}`)
    if(errors.length) process.exitCode=1
    else console.log('PASS: workload contract')
  } else throw Error()
} catch {
  console.error('Expected readable JSON. Usage: node lab.mjs sample web|worker|job|static OR node lab.mjs check FILE|-')
  process.exitCode=2
}
