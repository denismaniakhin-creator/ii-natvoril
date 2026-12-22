# Голоса зрителей из viewers.json. python3 engine/votes.py [epNN]: таблица или победивший вариант серии
import json,sys,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load(): return json.load(open(R+'/viewers.json'))
def total(ep):
    v=load().get(ep)
    if not v: return None
    return [sum(int(v.get(p,{}).get(k,0)) for p in('tiktok','youtube')) for k in('1','2')]
def winner(ep): # 1 или 2; 0: голосов нет или поровну, выбирает автор
    t=total(ep)
    return 0 if not t or t[0]==t[1] else 1 if t[0]>t[1] else 2
if __name__=='__main__':
    for ep in sys.argv[1:] or sorted(load()):
        t=total(ep);w=winner(ep)
        print(ep,'нет записи: прочитать комментарии' if t is None else f"за 1: {t[0]}, за 2: {t[1]}, "+(f'победил {w}' if w else 'голосов нет, вариант выбирает автор' if not sum(t) else 'поровну, вариант выбирает автор'))
