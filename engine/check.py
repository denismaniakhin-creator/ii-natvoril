# Проверка серии по ошибкам, найденным в статистике 22.12.2026. python3 engine/check.py episodes/epNN.json (после voice.py)
import sys,json,re
ep=json.load(open(sys.argv[1]));D=json.loads(open('build/data.js').read()[8:]);L=ep['lines'];E=[];W=[]
num=lambda s:int(re.sub(r'\D','',str(s)) or 0)
raw=json.dumps(ep,ensure_ascii=False)
if re.search(r'грн|гривн|гривен',raw,re.I): E.append('валюта сериала рубли, так решил Денис')
f=L[0] if isinstance(L[0],dict) else {}
b=f.get('mv',{}).get('B',{})
if 'x' not in b or abs(b.get('from',b['x'])-b['x'])>250: E.append('кота Бориса нет в первом кадре')
if not isinstance(L[1],list): E.append('серия начинается с немого действия, нужна реплика')
else:
    n=len(L[1][1].split())
    if n>7: E.append(f'первая фраза {n} слов, надо до 7')
if D['caps'][0][0]>.3: E.append('голос начинается позже 0,3 с')
if D['segs'][0]['end']>2.2: E.append('первый кадр дольше 2 с, нужна смена раньше')
if len(ep['title'].split())>4: E.append('заголовок длиннее 4 слов')
if 'КОТ' not in ep['title'].upper(): W.append('в заголовке нет кота')
if not 60<=D['end']<=100: E.append(f"длина {D['end']} с, надо 60-100")
if f.get('scene') in('living','bedroom') : W.append('первая сцена тёмная')
ins=[z['ins']['t'] for z in D['segs'] if isinstance(z.get('ins'),dict)]
if not 5<=len(ins)<=8 or len(set(ins))<4: E.append(f'вставок {len(ins)}, видов {len(set(ins))}; надо 5-8 и от 4 видов')
r=0
for it in L:
    still=isinstance(it,list) and len(it)<5 and it[2]=='wide'
    r=r+1 if still else 0
    if r>3: E.append('больше 3 реплик подряд без движения и вставки: '+it[1]);break
lon=[z for z in D['segs'] if z['end']-z['s']>4.2]
for z in lon: W.append(f"кадр {round(z['end']-z['s'],1)} с на {z['s']} с")
v=D['segs'][-1]
if v.get('cam')!='vote': E.append('последний кадр не выбор зрителей')
elif v['end']-v['s']>5: W.append('кадр выбора дольше 5 с')
def walk(o):
    if isinstance(o,dict):
        t=o.get('t');s=sum(num(q[1])*(-1 if '-' in str(q[1]) or '−' in str(q[1]) else 1) for q in o.get('rows',[]) if isinstance(q,list))
        if t=='receipt' and s!=num(o['total']): E.append(f"чек не сходится: {s} и {o['total']}")
        if t=='debt' and o.get('rows') and s!=o['to']: E.append(f"долг не сходится: {s} и {o['to']}")
        for x in o.values(): walk(x)
    elif isinstance(o,list):
        for x in o: walk(x)
walk(L)
for x in W: print('внимание:',x)
for x in E: print('ОШИБКА:',x)
print('длина',D['end'],'вставки',ins);sys.exit(1 if E else 0)
