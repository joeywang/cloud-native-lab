const profiles = ['web','worker','job','static']
const roles = ['build','manifest','runtime','rollback','data']
const text = v => typeof v === 'string' && !!v.trim()
const list = v => Array.isArray(v) && v.every(text)
export function sample(kind='web') {
  return {
    version:1, kind, environment:'preview',
    owners:Object.fromEntries(roles.map(role=>[role,role==='data'?'catalogue':'delivery'])),
    writers:[kind==='static'?'site-publisher':'release-controller'],
    desired:'release-18', observed:'release-18', rollback:'Restore release-17 and verify the success rate.',
    dependencies:kind==='static'?[]:['catalogue'], slo:99.9, budget:120,
    ...(kind==='web'?{port:8080}:{}), exceptions:[]
  }
}
export function check(c, today=new Date().toISOString().slice(0,10)) {
  const errors=[]
  function require(ok,id,message){ if(!ok) errors.push({id,message}) }
  if(!c || typeof c!=='object' || Array.isArray(c)) return [{id:'contract',message:'Supply one JSON object.'}]
  require(c.version===1,'version','Use contract version 1.')
  require(profiles.includes(c.kind),'kind','Choose web, worker, job or static.')
  require(text(c.environment),'environment','Name the target environment.')
  require(roles.every(r=>text(c.owners?.[r])),'owners','Assign build, manifest, runtime, rollback and data owners.')
  require(list(c.writers) && c.writers.length===1,'writers','Choose exactly one deployment writer for this environment.')
  require(text(c.desired),'desired','Identify the intended release.')
  require(text(c.observed) && c.observed===c.desired,'observed','Reconcile drift and verify the running release before recording it.')
  require(text(c.rollback),'rollback','Describe how to restore and verify the previous release.')
  require(list(c.dependencies),'dependencies','List dependencies by name, or use an empty array.')
  require(Number.isFinite(c.slo) && c.slo>0 && c.slo<=100,'slo','Set a success target above 0 and at most 100 percent.')
  require(Number.isFinite(c.budget) && c.budget>=0,'budget','Set a non-negative monthly ceiling in USD.')
  if(c.kind==='web') require(Number.isInteger(c.port) && c.port>0 && c.port<=65535,'port','Set an HTTP port from 1 to 65535.')
  require(Array.isArray(c.exceptions) && c.exceptions.every(e=>text(e?.owner) && text(e.reason) && text(e.expires) && /^\d{4}-\d{2}-\d{2}$/.test(e.expires) && Number.isFinite(Date.parse(e.expires)) && new Date(e.expires).toISOString().startsWith(e.expires) && e.expires>today),'exceptions','Give each exception an owner, reason and future UTC expiry date.')
  return errors
}
