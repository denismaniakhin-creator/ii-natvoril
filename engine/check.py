# Проверка серии по ошибкам, найденным в статистике 22.12.2026. python3 engine/check.py episodes/epNN.json (после voice.py)
import sys,json,re,os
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
if ep.get('format')=='mini': # 31.12.2026: 16-26 с, одна шутка, понятна без прошлых серий, вопрос поверх живой сцены, повтор без паузы (README, «Формат мини»)
    I=[z['ins']['t'] for z in D['segs'] if isinstance(z.get('ins'),dict)]
    if not 14<=D['end']<=26: E.append(f"длина {D['end']} с, у мини надо 14-26")
    say=' '.join(l[1] for l in L if isinstance(l,list))
    if re.search(r'прошл\w+ сери|продолжени|серия|часть',say,re.I): E.append('в мини нельзя упоминать прошлые серии: ролик смотрят люди, которые видят канал впервые')
    if re.search(r'руб|тысяч[иа]? руб',raw,re.I): W.append('в мини лучше без валюты: 9 из 10 зрителей TikTok в Украине')
    if len(say.split())>62: E.append(f'слов {len(say.split())}, в мини до 62')
    full=[t for t in I if t not in('ask','push','think','fan')]
    if len(full)>2: E.append(f'карточек на весь экран {len(full)}, в мини до 2')
    if any(z.get('cam')=='vote' or z.get('ins')=='vote' for z in D['segs']): E.append('в мини нет карточки выбора: вопрос ставь вставкой ask поверх живой сцены')
    if I[-1:]!=['ask']: E.append('последний кадр мини это живая сцена с вопросом зрителю (вставка ask)')
    for z in D['segs']:
        if z['end']-z['s']>3.6: E.append(f"кадр {round(z['end']-z['s'],1)} с на {z['s']} с, в мини до 3,6")
    c=ep.get('cover')
    if not c: E.append('нет обложки')
    elif len(c.get('text',[]))!=2 or any(len(t)>16 for t in c['text']): E.append('текст обложки: две строки, каждая до 16 знаков')
    for x in W: print('внимание:',x)
    for x in E: print('ОШИБКА:',x)
    print('мини, длина',D['end'],'слов',len(say.split()),'вставки',I);sys.exit(1 if E else 0)
short=ep.get('format')=='short' # короткая серия: один вопрос до конца, 30-45 с. С ep14 все серии такие, так Денис решил 24.12.2026
if int(re.search(r'ep(\d+)',os.path.basename(sys.argv[1])).group(1))>=14 and not short: E.append('с 24.12.2026 серии короткие: добавь "format":"short" и уложись в 30-45 с')
if short:
    if not 30<=D['end']<=46: E.append(f"длина {D['end']} с, у короткой серии надо 30-45")
elif not 60<=D['end']<=100: E.append(f"длина {D['end']} с, надо 60-100")
if f.get('scene') in('living','bedroom') : W.append('первая сцена тёмная')
ins=[z['ins']['t'] for z in D['segs'] if isinstance(z.get('ins'),dict)]
if short:
    if not 3<=len(ins)<=6 or len(set(ins))<3: E.append(f'вставок {len(ins)}, видов {len(set(ins))}; у короткой серии надо 3-6 и от 3 видов')
elif not 5<=len(ins)<=8 or len(set(ins))<4: E.append(f'вставок {len(ins)}, видов {len(set(ins))}; надо 5-8 и от 4 видов')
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
# выбор зрителей: серия продолжает победивший вариант, числа на экране настоящие
import os,votes
n=int(re.search(r'ep(\d+)',os.path.basename(sys.argv[1])).group(1));af=ep.get('after');ch=ep.get('chosen')
if n>=7:
    if not af or ch not in(1,2): E.append('нет полей "after": "epNN" (чью развилку продолжаем) и "chosen": 1 или 2')
    elif votes.total(af) is None and ep.get('unread'): W.append(f'комментарии к {af} не прочитаны, вариант выбрал автор')
    elif votes.total(af) is None: E.append(f'в viewers.json нет записи {af}: сначала прочитать комментарии')
    elif votes.winner(af) and votes.winner(af)!=ch: E.append(f'зрители {af} выбрали {votes.winner(af)}, а серия продолжает {ch}')
cov=ep.get('cover') # обложка у каждой серии, так Денис решил 27.12.2026
if n>=21:
    if not cov: E.append('нет обложки: добавь поле "cover" (README, раздел «Обложки»)')
    elif len(cov.get('text',[]))!=2 or any(len(t)>16 for t in cov['text']): E.append('текст обложки: две строки, каждая до 16 знаков')
if re.search(r'вы (выбрали|решили|проголосовали)|(выбрали|решили) зрители|зрители (выбрали|решили)|по вашим голосам',raw,re.I) and not(af and votes.winner(af)): E.append('сказано, что выбрали зрители, а голосов за победителя нет')
for z in D['segs']:
    o=z.get('ins')
    if isinstance(o,dict) and o['t']=='poll' and [o.get('a',['',0])[1],o.get('b',['',0])[1]]!=votes.total(o.get('ep')): E.append(f"голоса на экране не совпадают с viewers.json: {votes.total(o.get('ep'))}")
for x in W: print('внимание:',x)
for x in E: print('ОШИБКА:',x)
print('длина',D['end'],'вставки',ins);sys.exit(1 if E else 0)
