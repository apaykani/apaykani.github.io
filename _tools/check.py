from pathlib import Path
from lxml import html
from urllib.parse import urlsplit
import re
index={}
root=Path('_preview')
for path in root.rglob('*.html'):
 doc=html.fromstring(path.read_bytes().decode())
 assert len(doc.xpath('//h1'))==1,path
 ids=doc.xpath('//@id')
 assert len(set(ids))==len(ids),path
 assert not doc.xpath('//img[not(@alt)]'),path
 index[path]=doc
count=0
for path,doc in index.items():
 for loc in doc.xpath('//@href|//@src'):
  url=urlsplit(loc)
  if url.scheme:continue
  dest=root/url.path.lstrip('/') if url.path else path
  if dest.is_dir():dest=dest/'index.html'
  assert dest.is_file(),(path,loc,dest)
  if url.fragment:assert url.fragment in index[dest].xpath('//@id'),(path,loc)
  count+=1
for path in root.rglob('*.css'):
 for loc in re.findall(r'url\(["\']?([^)"\']+)',path.read_text()):
  assert (path.parent/loc).is_file(),loc
pub=index[root/'publications/index.html']
assert len(pub.xpath('//div[@class="highlights"]/a'))==6
assert len(pub.xpath('//ol/li'))==14
print('Passed',len(index),'pages and',count,'local link and asset checks.')
