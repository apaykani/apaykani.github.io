"""Mirror the group layout for static hosting. Source pages are compatible with Jekyll at the domain root."""
from pathlib import Path
from html import escape
import re,yaml,os
os.chdir(Path(__file__).resolve().parent.parent)
import shutil
out=Path('_preview')
shutil.copytree('assets',out/'assets',dirs_exist_ok=True)
def put(path,text):
 path=Path(path)
 path.parent.mkdir(exist_ok=True,parents=True)
 path.write_text(text)
def text(path):return Path(path).read_text()
def clean(s):
 return escape(s.replace('{','').replace('}','').replace('\\&','&').replace('--','–').strip())
bib=text('_bibliography/papers.bib')
strings=dict(re.findall(r'@string\{(\w+)\s*=\s*\{(.+?)\}\}',bib))
papers={}
for key,raw in re.findall(r'@(?:article|inproceedings)\{(\w+),\s*(.*?)\n\}',bib,re.S|re.I):
 d={}
 for field,val in re.findall(r'^\s*(\w+)\s*=\s*(.+?)\s*,?\s*$',raw,re.M):
  d[field]=clean(strings.get(val,val))
 papers[key]=d
def entry(key):
 d=papers[key]
 names=[]
 for a in d['author'].split(' and '):
  n=' '.join(reversed(a.split(', '))) if a!='others' else 'et al.'
  names.append('<strong>'+n+'</strong>' if n=='Amin Paykani' else n)
 links=f'<a href="https://doi.org/{d["doi"]}">DOI</a>'
 if 'html' in d:links+='<a href="'+d['html']+'">Open access</a>'
 return f"""<div class="entry" data-year="{d['year']}"><h4>{d['title']}</h4><p>{', '.join(names)}</p><p><em>{d.get('journal',d.get('booktitle'))}</em> · {d['year']}</p>{links}</div>"""
def bibliography():
 s=''
 for year in sorted({d['year'] for d in papers.values()},reverse=True):
  s+=f'<h3>{year}</h3><ol class="bibliography">'
  for key,d in papers.items():
   if d['year']==year:s+=f'<li id="{key}">'+entry(key)+'</li>'
  s+='</ol>'
 return s
def news(limit=None):
 s='<div class="news">'
 for item in yaml.safe_load(text('_data/news.yml'))[:limit]:
  msg=item['text']
  msg=re.sub(r'\[(.+?)\]\((.+?)\)',r'<a href="\2">\1</a>',msg)
  msg=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',msg)
  msg=re.sub(r'\*(.+?)\*',r'<em>\1</em>',msg)
  date=item['date']
  s+=f'<article><time datetime="{date:%Y-%m}">{date:%b %Y}</time><div><p>{msg}</p></div></article>\n'
 return s+'</div>'
cards=''
for h in yaml.safe_load(text('_data/highlights.yml')):
 key=h['id']
 d=papers[key]
 art=h['art']
 visual=f'<div class="art {art}"></div>' if '.' not in art else f'<div class="paper-art"><img src="/assets/img/{art}" loading="lazy" alt=""></div>'
 link='/publications/'+h['slug']+'/'
 year=d['year']
 title=escape(h['title'])
 summary=escape(h['summary'])
 cards+=f'''<a href="{link}">{visual}<span class="meta">{h['label']} · {year}</span><h3>{title}</h3><p>{summary}</p></a>\n'''
 if 'figure' in h:
  url='/assets/img/'+h['figure']
  fig=f'<figure><a href="{url}"><img alt="{escape(h["caption"])}" src="{url}"></a><figcaption>{escape(h["caption"])} <a href="{url}">Full-size figure</a></figcaption></figure>'
 else:fig='<div class="art fuel" style="margin-top:2rem" role="img" aria-label="Ternary fuel composition diagram with pure ammonia, methane and hydrogen at the vertices"></div>'
 info=dict(layout='group',title=h['title'],permalink=link,description=h['summary'])
 html=f'''<article class="wrap detail inner"><a href="/publications/">All publications</a>
<h1>{title}</h1><p class="deck">{summary}</p><p>{escape(h['more'])}</p>
{fig}
{entry(key)}
<p><a href="/publications/#{key}">Find this paper in the list</a></p></article>'''
 put('_pages/highlight-'+key+'.md','---\n'+yaml.safe_dump(info,sort_keys=False,allow_unicode=True)+'---\n'+html)
put('_includes/cards.html',cards)
for f in Path('_pages').glob('*.md'):
 _,front,body=f.read_text().split('---',2)
 meta=yaml.safe_load(front)
 body=re.sub(r'{% comment %}.*?{% endcomment %}','',body,flags=re.S)
 body=body.replace('{% include cards.html %}',cards).replace('{% bibliography --template group_entry %}',bibliography())
 body=body.replace('{% include recent.html limit=5 %}',news(5)).replace('{% include recent.html %}',news())
 page=text('_layouts/group.html').replace('{{ page.title }}',escape(meta['title'])).replace('{{ page.description | escape }}',escape(meta['description'])).replace('{{ content }}',body)
 assert '{%' not in page and '{{' not in page
 name=meta['permalink'].strip('/')
 put(out/name/'index.html' if name!='404.html' else out/name,page)
print(len(papers),'papers,',len(list(out.rglob('*.html'))),'pages')
