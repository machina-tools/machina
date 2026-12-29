'use strict';
const form=document.querySelector('form');
const lang=document.documentElement.lang;
const t=(it,en)=>lang==='en'?en:it;
const button=form.querySelector('button');
const label=button.querySelector('span');
const normal=label.textContent;
const error=form.querySelector('[role=alert]');
const success=document.querySelector('.success');
const description=form.elements.details;
const counter=document.getElementById('counter');
function measure(){
  counter.textContent=description.value.length+' / 4000';
}
measure();
form.addEventListener('input',event=>{event.target.setCustomValidity('');measure()});
form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(button.disabled)return;
  const data=Object.fromEntries(new FormData(form));
  for (const key of Object.keys(data)) data[key]=data[key].trim();
  if(!/[\p{L}\p{N}]/u.test(data.name)) form.elements.namedItem('name').setCustomValidity(t('Inserisci il tuo nome.','Enter your name.'));
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) form.elements.email.setCustomValidity(t('Verifica l’indirizzo email.','Check your email address.'));
  if([...data.details].length<30 || !/[\p{L}\p{N}]/u.test(data.details))
    description.setCustomValidity(t('Descrivi la richiesta in almeno 30 caratteri.','Please describe your request in at least 30 characters.'));
  if(!form.reportValidity())return;
  error.hidden=true;
  button.disabled=true;
  form.setAttribute('aria-busy','true');
  label.textContent=t('Invio in corso…','Sending…');
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),18000);
  const uncertain=t('Non ho ricevuto conferma. Conserva il testo e verifica via email prima di riprovare.','No confirmation received. Keep your message and check by email before retrying.');
  let problem=uncertain;
  try{
    const response=await fetch('https://commesio.it/machina/contact.php',{
      method:'POST',credentials:'omit',redirect:'error',headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data),signal:controller.signal
    });
    const answer=await response.json();
    if(response.ok && answer.status==='accepted' && /^MC-[0-9A-F]{10}$/.test(answer.reference)){
      success.querySelector('bdi').textContent=data.email;
      success.querySelector('b').textContent=answer.reference;
      form.hidden=true;
      form.reset();
      success.hidden=false;
      success.focus();
      return;
    }
    if(response.status===422)problem=t('Controlla nome, email e descrizione.','Check your name, email and description.');
    if(response.status===429)problem=t('Limite temporaneo raggiunto. Riprova tra un’ora.','Temporary limit reached. Try again in an hour.');
    if(response.status===503)problem=t('Il servizio è al momento indisponibile. Puoi usare l’email diretta.','The service is temporarily unavailable. You can email me directly.');
  }catch{ /* A network error cannot establish delivery. Keep all fields intact. */ }
  finally{
    clearTimeout(timeout);
    button.disabled=false;
    form.removeAttribute('aria-busy');
    label.textContent=normal;
  }
  error.textContent=problem+' contact@machina.chat';
  error.hidden=false;
});
form.hidden=false;

const prompts={
  project:description.placeholder,
  fix:t('Che cosa stavi facendo? Descrivi i passaggi, il risultato atteso e l’errore che vedi. Indica il software o la versione se li conosci.',
        'What were you doing? Describe the steps, the expected result and the error you see. Include the software or version if known.'),
  agency:t('Che tipo di supporto cerchi? Raccontami il primo intervento, le tecnologie coinvolte e le eventuali scadenze.',
           'What kind of support do you need? Describe the first task, the technologies involved and any deadlines.'),
  other:t('Descrivi la tua domanda e aggiungi i dettagli che mi aiutano a risponderti.', 'What would you like to ask? Add any context that will help me answer.')
};
function hint(){description.placeholder=prompts[form.elements.topic.value]}
form.addEventListener('change',hint);
addEventListener('pageshow',hint);
hint();
