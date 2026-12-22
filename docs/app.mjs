import {sample,check} from './policy.mjs'
const $ = selector => document.querySelector(selector)
let kind = 'web'
const faults = [
  ['Second deployment writer', c => c.writers.push('manual-publisher')],
  ['Observed release lags behind', c => c.observed = 'release-17'],
  ['Missing rollback plan', c => c.rollback = ''],
  ['No runtime owner', c => delete c.owners.runtime]
]
function render(){
  const contract = sample(kind)
  document.querySelectorAll('input').forEach((input,i) => {
    if(input.checked) faults[i][1](contract)
  })
  for(const button of document.querySelectorAll('nav button')){
    button.setAttribute('aria-pressed',button.value === kind)
  }
  const issues = check(contract)
  $('#result').classList.toggle('blocked',Boolean(issues.length))
  $('#status').textContent = issues.length ? `Blocked · ${issues.length}` : 'Contract passes'
  $('#findings').replaceChildren()
  for(const message of issues.length ? issues.map(i => i.message) : ['One writer, named owners and matching releases. This checks declarations, not live service health.']){
    const p = document.createElement('p')
    p.textContent = message
    $('#findings').append(p)
  }
  const json = JSON.stringify(contract,null,2) + '\n'
  $('pre').textContent = json
  const link = $('#download')
  if(link.href) URL.revokeObjectURL(link.href)
  link.href = URL.createObjectURL(new Blob([json],{type:'application/json'}))
}
for(const profile of ['web','worker','job','static']){
  const button = document.createElement('button')
  button.value = profile
  button.textContent = profile
  button.onclick = () => {kind = profile; render()}
  $('nav').append(button)
}
for(const [name] of faults){
  const label = document.createElement('label')
  const input = document.createElement('input')
  input.type = 'checkbox'
  input.onchange = render
  label.append(input,name)
  $('#faults').append(label)
}
$('#reset').onclick = () => {
  document.querySelectorAll('input').forEach(input => input.checked = false)
  render()
}
render()
