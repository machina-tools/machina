'use strict';
const form=document.querySelector('form');
const lang=document.documentElement.lang;
const t=(it,en)=>lang==='en'?en:it;
const button=form.querySelector('button');
const label=button.querySelector('span');

const error=form.querySelector('[role=alert]');
const success=document.querySelector('.success');
const description=form.elements.details;
const counter=document.getElementById('counter');
// Only approved public labels can enter the editable message. No job data or tracking.
const workshops=new Map([
  ['piccole-serie', t('Piccole serie','Small batches')],
  ['isola-robotizzata', t('Isola robotizzata','Robotic cell')],
  ['rettifica', t('Rettifica','Grinding')],
  ['articolo', t('Margine di commessa in officina','Job margins in the workshop')]
]);
const source=new URLSearchParams(location.search).get('officina');
if(new URLSearchParams(location.search).get('prodotto')==='listini'){
  document.title=t('Interesse per Listini','Listini interest')+' · Machina';
  const title=document.querySelector('.copy h1');
  title.replaceChildren(t('Listini offline','Listini offline'),document.createElement('br'),t('a 29 €','for €29'),title.querySelector('span'));
  document.querySelector('.copy p').textContent=t(
    'Stiamo valutando un prezzo di 29 € una tantum. Ti contatterò via email per questa richiesta. Nessun ordine, prenotazione o pagamento. Non allegare listini né dati dei clienti.',
    'We’re considering a one-time price of €29. I’ll email you about this request. No purchase, reservation or payment. Keep price lists and customer details private.');
  form.elements.topic.value='other';
  form.querySelector('fieldset').hidden=true;
  form.querySelector('label[for=details]').textContent=t('Il tuo interesse (testo modificabile)','Your interest (editable)');
  description.value=t(
    'Mi interessa Listini offline a 29 € una tantum. Vorrei ricevere informazioni sulla disponibilità.',
    'I’m interested in Listini offline for a one-time price of €29. Please email me about availability.');
  label.textContent=t('Segnala interesse','Register interest');
  for(const a of document.querySelectorAll('.locales a'))a.search='?prodotto=listini';
  const back=success.querySelector('a');
  back.href='/demos/listini/'+t('','#en');
  back.textContent=t('Torna a Listini →','Back to Listini →');
} else if(workshops.has(source)){
  const topic=workshops.get(source);
  const title=document.querySelector('.copy h1');
  title.replaceChildren(t('Un esempio per','An example for'),document.createElement('br'),
      t('la tua officina','your workshop'),title.querySelector('span'));
  document.querySelector('.copy p').textContent=t(
    'Ti risponderò via email con un esempio di Commesio. Puoi modificare la richiesta. Non servono importi, documenti o nomi dei clienti.',
    'I’ll email you a Commesio example. Edit the request as you like. No prices, documents or client names are needed.');
  if(!description.value)description.value=t(
    'Vorrei un esempio di Commesio con dati fittizi per confrontare preventivo e consuntivo. Mi interessa il caso «'+topic+'».',
    'Please send me a Commesio example with sample data comparing estimated and actual costs. I’m interested in “'+topic+'”.');
  for(const a of document.querySelectorAll('.locales a'))a.search='?officina='+source;
}
const normal=label.textContent;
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
