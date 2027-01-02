"""Generate the public demo directory. Uses only reviewed public files and Python's stdlib."""
from pathlib import Path
from html import escape
from string import Template
from urllib.parse import urlsplit
import hashlib
import json
import re
import sys

HERE = Path(__file__).resolve().parent
PROJECTS = json.loads((HERE / 'projects.json').read_text())
# These dedicated deployments remain available only via the links originally shared.
EXCLUDED = {'webhook-lab', 'coloring-book-lab', 'due-parole', 'stockroom', 'listino', 'flusso'}
SECTIONS = {
    'all': ('Tutti', 'All'),
    'business': ('Gestionali', 'Business'),
    'officine': ('Officine', 'Machining'),
    'apps': ('App web', 'Web apps'),
    'automation': ('Automazioni', 'Automation'),
    'tools': ('Strumenti dev', 'Dev tools'),
}
ICONS = {
    'officine': '<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8M8 12h1m6 0h1m-8 5h1m6 0h1"/>',
    'all': '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    'business': '<path d="M4 20V10m8 10V4m8 16v-7" stroke-width="2.6"/>',
    'apps': '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M6 6.5h.2M9 6.5h.2"/>',
    'automation': '<rect x="2" y="3" width="7" height="7" rx="2"/><rect x="15" y="14" width="7" height="7" rx="2"/><path d="M6 10v4a4 4 0 0 0 4 4h5M9 6h5a4 4 0 0 1 4 4v4"/>',
    'tools': '<path d="m6 7-5 5 5 5M18 7l5 5-5 5M14 4l-4 16"/>',
    'arrow': '<path d="M5 19 19 5M5 5h14v14"/>',
    'mail': '<rect x="2" y="4" width="20" height="16" rx="4"/><path d="m3 6 9 7 9-7"/>',
    'globe': '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.5 12h19"/>',
    'down': '<path d="m6 9 6 6 6-6"/>',
}
def icon(name):
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICONS[name]+'</svg>'

def check(root):
    pages, ids, urls, tools = set(), set(), set(), set()
    for entry in PROJECTS:
        key, url = entry['id'], entry['path']
        if (key in ids or url in urls or not re.fullmatch('[a-z][a-z0-9-]+', key)
                or entry['language'] not in ('it','en','it-en') or entry['type'] not in SECTIONS or entry['type']=='all'
                or not re.fullmatch('[a-z]+', entry['cover']) or not all(entry[k].strip() for k in ('it','en','name'))):
            raise ValueError(f'Invalid or duplicate project: {key}')
        ids.add(key)
        urls.add(url)
        thumb = HERE / 'previews' / (key + '.webp')
        if thumb.is_symlink() or thumb.read_bytes()[8:12] != b'WEBP':
            raise ValueError(f'Invalid preview for {key}')
        if url == 'https://app.commesio.it/demo':
            continue
        if not re.fullmatch(r'/(demos|tools)/[a-z0-9-]+/(?:index(?:-web)?\.html)?(?:#[a-z-]+)?', url):
            raise ValueError(f'Unexpected path: {url}')
        path = urlsplit(url).path
        if path.startswith('/demos/'):
            slug = path.split('/')[2]
            if slug in EXCLUDED:
                raise ValueError('Dedicated demo cannot enter public index')
            pages.add(slug)
        else:
            tools.add(path.split('/')[2])
        dest = root / path.lstrip('/')
        if dest.is_dir():
            dest /= 'index.html'
        if not dest.is_file() or dest.resolve() != dest:
            raise ValueError(f'Missing target: {path}')
    pending = {d.parent.name for d in (root/'demos').glob('*/index.html')} - EXCLUDED - pages - {'en'}
    pending.update('tools/'+p.parent.name for p in (root/'tools').glob('*/index*.html') if p.parent.name not in tools)
    if pending:
        raise ValueError(f'Review the new demo(s) for the showcase or explicitly exclude: {sorted(pending)}')

def asset(root, name):
    data=(HERE/name).read_bytes()
    target=root/'demos'/name
    target.parent.mkdir(parents=True,exist_ok=True)
    target.write_bytes(data)
    return '/demos/'+name+'?v='+hashlib.sha256(data).hexdigest()[:10]

def render(root):
    check(root)
    base = root/'demos'
    template=Template((HERE/'page.html').read_text())
    style=asset(root,'showcase.css')
    script=asset(root,'showcase.js')
    for static in ('adwaita-latin.woff2','OFL.txt','share.jpg','share-en.jpg'):
        asset(root,static)
    for lang in ('it','en'):
        en=lang=='en'
        def tr(it,eng):
            return eng if en else it
        gallery='/demos/en/' if en else '/demos/'
        destination='/contact/en/' if en else '/contact/'
        def header(contact_page=False):
            prefix='/contact/' if contact_page else '/demos/'
            return Template((HERE/'header.html').read_text()).substitute(
                it_path=prefix, en_path=prefix+'en/', lang_label=tr('Lingua del sito','Site language'),
                it='aria-current="page"' if not en else '',en='aria-current="page"' if en else '',
                symbol=icon('apps' if contact_page else 'mail'),
                action=tr('Demo','Demos') if contact_page else tr('Contatti','Contact'),
                target=gallery if contact_page else destination)
        topics=[('project','Progetto','Project'),('fix','Problema tecnico','Technical issue'),
                ('agency','Collaborazione','Partnership'),('other','Altro','Other')]
        options=''.join(f'<label><input type="radio" name="topic" value="{val}" {"checked" if i==0 else ""}><span>{tr(it,eng)}</span></label>' for i,(val,it,eng) in enumerate(topics))
        contact=Template((HERE/'contact.html').read_text()).substitute(
            lang=lang,canonical=destination,title=tr('Contatti','Contact'),header=header(True),
            style=style,contact_style=asset(root,'contact.css'),plane=asset(root,'flight.svg'),script=asset(root,'contact.js'),
            line1=tr('Parliamo del ','Tell me about '),line2=tr('tuo progetto','your project'),
            summary=tr('Che cosa vuoi creare o sistemare? Raccontami da dove parti e il risultato che cerchi. Ti risponderò via email.',
                       'What would you like to build or fix? Tell me where things stand and what you want to achieve. I’ll reply by email.'),
            fallback=tr('Per scrivermi senza JavaScript usa','Without JavaScript, email me at'),
            intent=tr('Di cosa hai bisogno?','What do you need?'),options=options,
            name=tr('Nome','Name'),name_hint=tr('Il tuo nome','Your name'),email_hint=tr('nome@azienda.it','you@company.com'),
            request=tr('Descrivi la tua richiesta','Describe your request'),
            prompt=tr('Qual è l’obiettivo? Se qualcosa non funziona, indica i passaggi, cosa succede e cosa ti aspettavi. Aggiungi eventuali scadenze.',
                      'What’s the goal? If something is broken, include the steps, what happened and what you expected. Mention any deadlines.'),
            limit=tr('Almeno 30 caratteri','At least 30 characters'),
            warning=tr('Evita password e dati riservati.','Leave out passwords and confidential data.'),
            privacy=tr('Uso dei dati','How your data is used'),
            policy=tr('Alessandro Panigada usa nome, email e descrizione per gestire la tua richiesta e risponderti. Il servizio di invio su commesio.it, ospitato da Hostinger, inoltra il messaggio alla casella Machina. Il filtro antispam usa impronte temporanee di IP, email e contenuto per un’ora e le elimina alla successiva elaborazione. Nessuna iscrizione a newsletter. Per accesso o cancellazione scrivi a',
                      'Alessandro Panigada uses your name, email and description to handle and reply to your request. The mail service on commesio.it, hosted by Hostinger, forwards it to the Machina inbox. Spam prevention uses temporary hashes of IP, email and message for one hour and removes them on the next request. No newsletter sign-up. For access or deletion, email'),
            send=tr('Invia richiesta','Send request'),mail=icon('mail'),arrow=icon('arrow'),
            success=tr('Richiesta inviata','Request sent'),ref=tr('Riferimento','Reference'),
            explain=tr('Grazie! Ti risponderò a','Thank you! I’ll reply to'),gallery=gallery,back=tr('Esplora le demo','Explore the demos'))
        contact_path=root/destination.strip('/')
        contact_path.mkdir(parents=True,exist_ok=True)
        (contact_path/'index.html').write_text(contact)
        cards=[]
        for i,p in enumerate(PROJECTS):
            preview=asset(root,'previews/'+p['id']+'.webp')
            kind=SECTIONS[p['type']][en]
            target_url=p['path']+('#en' if en and p['language']=='it-en' else '')
            lang_name={'it-en':tr('Italiano e inglese','Italian and English'),'it':tr('Italiano','Italian'),'en':tr('Inglese','English')}[p['language']]
            name=escape(p['name'])
            label=tr('Apri','Open')+' '+name+' · '+lang_name+' · '+tr('nuova scheda','new tab')
            priority='loading="lazy"' if i>=3 else ('fetchpriority="high"' if not i else '')
            cards.append(f'''<article data-category="{p['type']}" data-language="{p['language']}">
<a class="card" href="{escape(target_url)}" target="_blank" rel="noopener noreferrer" aria-label="{label}" aria-describedby="desc-{i}">
<div class="art {p['cover']}"><img {priority} width="1100" height="740" src="{preview}" alt=""></div>
<div class="body">
<div class="meta"><span>{kind}</span><span class="sep"></span><span aria-label="{lang_name}">{p['language'].upper()}</span></div>
<h2>{name}</h2><p id="desc-{i}">{escape(p[lang])}</p>
<span class="open">{icon('arrow')}</span></div>
</a></article>''')
        opts=''.join(f'<button type="button" data-type="{key}" aria-pressed="{str(key=="all").lower()}">{icon(key)}{label[en]}'+(f'<span class="amount">{len(cards)}</span>' if key=='all' else '')+'</button>' for key,label in SECTIONS.items())
        summary=tr('Gestionali, app web e strumenti open source da provare nel browser, senza registrazione.', 'Business apps, web tools and open-source projects you can try right in your browser. No sign-up needed.')
        path=base/'en' if en else base
        path.mkdir(exist_ok=True)
        page=template.substitute(lang=lang, canonical='/demos/en/' if en else '/demos/', script=script, style=style,
            header=header(), destination=destination, cta=tr('Raccontami il progetto','Tell me about it'),
            headline=tr('Demo interattive','Interactive demos'), summary=summary, choices=opts, share=tr('share.jpg','share-en.jpg'),
            app_lang=tr('Lingua delle demo','Demo language'), all_lang=tr('Tutte le lingue','All languages'),
            italian=tr('Italiano','Italian'), english=tr('Inglese','English'), filters=tr('Filtra i progetti','Filter projects'),
            globe=icon('globe'),down=icon('down'), cards='\n'.join(cards), arrow=icon('arrow'),
            no_match=tr('Nessuna demo per questi filtri.', 'No demos match these filters.'),
            reset=tr('Mostra tutte le demo','Show all demos'),back=tr('Torna in alto','Back to top'),
            caption=tr('Ogni demo usa dati di esempio.','The demos use sample data.'),
            agency=tr('Hai un progetto in mente?', 'Have a project in mind?'))
        (path/'index.html').write_text(page)

if __name__=='__main__':
    render(Path(sys.argv[1]).resolve())
