# Projects live here. Edit, run `python3 build.py`, and index.html is rewritten.
from html import escape as e
G='https://github.com/jfalconi-cavallini/'
GROUPS=[
('data','Data and prediction','#43205c',[
 ('mlb','MLB Predictions','Ranks every hitter on the day’s slate by home run probability, using live rosters, lineups and park factors. In a September 2026 backtest, 4.13 of its daily top 20 homered. Random starters got 2.38.','Next.js, TypeScript, MLB Stats API',[('Open app','https://mlb-predictions.vercel.app'),('Code',G+'mlb_predictions')]),
 ('soccer','Soccer Bet Scout','Rates 393 European clubs and gives a probability for every scoreline. Replayed over 8,630 league matches, its top pick was right 51.8% of the time, against 43.4% for league averages.','Python, Next.js, GitHub Actions',[('Code',G+'soccer-bet-scout')]),
 ('orderbook','Crypto order book','Streams Coinbase’s BTC-USD feed over WebSocket, keeps every price level in memory, and plots bid, ask and depth live.','Python, WebSockets, Matplotlib',[('Code',G+'crypto-btcusd-orderbook')]),
]),
('apps','Full-stack apps','#8a2f4c',[
 ('aiprep','AIPrep','A free SAT prep site with about 2,800 practice questions, a daily challenge and an AI tutor that knows which question you’re on. Built with a teammate.','Next.js, TypeScript, OpenAI API, Redis',[('Visit site','https://sat-website-kappa.vercel.app'),('Code',G+'sat_website')]),
 ('realestate','Real Real Estate','Post property listings, browse a feed, comment in threads and message other users privately.','Next.js, Prisma, PostgreSQL, Auth.js',[('Open app','https://real-real-estate-ochre.vercel.app'),('Code',G+'real-real-estate')]),
 ('tutor','Tutor Platform','The backend for a tutoring service: accounts, hashed passwords and a relational schema for students and sessions. Still in development.','Next.js, TypeScript, Prisma, Neon',[('Open app','https://tutor-platform-delta.vercel.app'),('Code',G+'tutor-platform')]),
 ('minigames','Online Minigames','Multiplayer rooms for three games. The server deals the cards, checks every turn and keeps each gin rummy hand private. Its free server can take a minute to wake up.','Node.js, Express, Socket.IO',[('Play','https://online-minigames.onrender.com/'),('Code',G+'online_minigames')]),
 ('caradvisor','AI Car Advisor','Ask for “a red Kia” in plain language and get matching cars from a dealership’s live inventory.','OpenAI API, Python, custom inventory API',[('Open app','https://ai-car-chatbot-production.up.railway.app'),('Code',G+'AI-car-chatbot')]),
]),
('sites','Business websites','#b0402a',[
 ('metaminds','MetaMinds STEM Academy','A tutoring company I co-founded. I built the site, the portal where families see session notes, homework and skill progress, and a library of learning games.','Next.js, TypeScript, Supabase',[('Visit site','https://www.metamindsstemacademy.com')]),
 ('piccolinas','Piccolinas Party','My parents’ event design and rental business in Merced, California. I worked in it through high school, then built its website.','Next.js, TypeScript',[('Visit site','https://www.piccolinasparty.com/'),('Code',G+'piccolinas_party_website')]),
 ('sosa','Sosa’s World','A smoke shop site with animated product categories and a loud, psychedelic brand.','Next.js, Vercel',[('Visit site','https://sosas-world.vercel.app/'),('Code',G+'sosas-world')]),
 ('anejo','Añejo Taqueria','A restaurant site that puts the menu, the brand and the location first.','Next.js, Vercel',[('Visit site','https://anejo-taqueria2.vercel.app'),('Code',G+'anejo-taqueria2')]),
]),
('systems','Systems, APIs and tools','#1d4450',[
 ('udp','UDP latency logger','A sender stamps each packet with a nanosecond clock. The receiver drains its socket without blocking and logs how long every packet took.','C++17, UDP sockets, poll()',[('Code',G+'UDP-Packet-Sniffer-Sender')]),
 ('vault','Student Vault API','A REST API for tutoring records with versioned migrations, paginated lists and consistent error responses. Login and roles come next.','Java 21, Spring Boot, PostgreSQL, Flyway',[('Code',G+'student-database')]),
 ('carapi','Used Car REST API','Scrapes a dealership’s inventory every day and serves it as JSON, with endpoints to create, read, update and delete cars.','Python, Flask, SQLAlchemy',[('Code',G+'dealership_api_used_cars')]),
 ('carmgmt','Car Management System','An inventory dashboard with search and editing. It refreshes itself daily and catches duplicates by VIN.','Python, Flask, SQLite',[('Code',G+'car-management-system')]),
 ('clipboard','Context Clipboard','A desktop app that recognizes what you copied, such as an address, JSON or a sum, and offers the right action.','Electron, Node.js',[('Code',G+'context-clipboard')]),
])]
N=sum(len(g[3]) for g in GROUPS)
VAULT='''<pre aria-label="A request from the Student Vault API"><b>POST</b> /api/students
{
  "name": "Sam Lee",
  "grade": "7",
  "subjects": ["Math"],
  "timezone": "America/Chicago"
}

<b>201</b> Created</pre>'''
OUT='target="_blank" rel="noopener"'
def shot(k,t,ls): return f'<a class="shot" href="{ls[0][1]}" {OUT} aria-label="{e(t)}: {ls[0][0].lower()}">'+(VAULT if k=='vault' else f'<img src="images/{k}.webp" alt="" width="1120" height="700" loading="lazy">')+'</a>'
idx=groups=jump='';i=0
for gid,gt,col,ps in GROUPS:
    jump+=f'<a href="#g-{gid}" style="--c:{col}">{gt}</a>'; idx+=f'<h3>{gt}</h3><ul>'; groups+=f'<section class="group" style="--c:{col}" aria-labelledby="g-{gid}"><h3 id="g-{gid}">{gt}</h3>'
    for j,(k,t,d,s,ls) in enumerate(ps):
        idx+=f'<li><button type="button" data-i="{i}">{t}</button></li>'
        links=''.join(f'<a href="{u}" {OUT}>{n}</a>' for n,u in ls)
        groups+=f'<article id="p-{k}" data-c="{col}" style="--j:{j}">{shot(k,t,ls)}<div class="txt"><h4>{t}</h4><p>{d}</p><p class="tech">{s}</p><p class="go">{links}</p></div></article>\n'; i+=1
    idx+='</ul>'; groups+='</section>'

# The walk. Dates are the month of each repo's first commit.
D=dict(carmgmt='Aug 2025',carapi='Aug 2025',caradvisor='Aug 2025',udp='Aug 2025',orderbook='Aug 2025',minigames='Aug 2025',clipboard='Sep 2025',aiprep='Sep 2025',metaminds='Feb 2026',tutor='Feb 2026',anejo='Feb 2026',sosa='Mar 2026',piccolinas='Mar 2026',realestate='Mar 2026',soccer='Mar 2026',mlb='Apr 2026',vault='Oct 2026')
SHORT=dict(carmgmt='An inventory dashboard that refreshes itself every day.',carapi='A dealership’s stock, scraped daily and served as JSON.',caradvisor='Ask for a red Kia in plain English and get real matches.',udp='Times network packets to the microsecond, in C++.',orderbook='Coinbase’s live Bitcoin order book, kept in memory.',minigames='Multiplayer card rooms where the server is the dealer.',clipboard='A desktop app that knows what you just copied.',aiprep='Free SAT practice with an AI tutor.',tutor='Accounts and scheduling data for a tutoring service.',anejo='A site for a taqueria in Fort Worth.',sosa='A smoke shop site with a loud, psychedelic look.',piccolinas='My parents’ business, with a site to match.',realestate='Listings, comments and private messages.',soccer='A probability for every scoreline in European soccer.',mlb='Ranks who is most likely to homer today.',vault='A Java and Spring Boot API for tutoring records.')
P={p[0]:p for g in GROUPS for p in g[3]}
def pj(k): return f'<div class="pj" data-k="{k}"><h4>{P[k][1]} <small>{D[k]}</small></h4><p>{SHORT[k]}</p><p class="go">'+''.join(f'<a href="{u}" {OUT}>{n}</a>' for n,u in P[k][4])+'</p></div>'
STOPS=[
('lima','2000','2000','Born in Lima, Peru','<p>Keep scrolling and I’ll walk you through the rest.</p>',[]),
('merced','2002','2002','Merced, California','<p>My family moved here when I was two. I grew up working in my parents’ business, Piccolinas Party, and later I built its website.</p><p class="go"><a href="https://www.piccolinasparty.com/" target="_blank" rel="noopener">See Piccolinas Party</a></p>',[]),
('golden','2018','2018','Golden Valley High School','<p>I graduated in Merced with a 4.83 GPA while working in the family business.</p>',[]),
('ucsd','2019','2019 to 2023','B.S. in Computer Science, UC San Diego','<p>I earned my bachelor’s degree in June 2023. I taught computer science along the way as a department tutor and TA, helping more than 100 students with data structures, algorithms and web development, and I worked at Juni Learning.</p>',[]),
('edladder','Apr 2023','April 2023 to February 2025','Academic coach, EdLadder','<p>I tutored students at Altus Schools, a San Diego charter network that brought EdLadder in. I also worked with their progress data in Python, pandas and PostgreSQL, and charted it in matplotlib.</p>',[]),
('magikid','Jun 2023','Lead instructor, June 2023 to February 2025','Full-stack work at Magikid Robotics Lab','<p>I built new features for the lab’s website and backend. I also wrote its web development curriculum, from React front ends and APIs to Docker and automated testing.</p>',[]),
('rev','2025','April 2025 to June 2026','Software development tutor, Revolution Prep','<p>I debugged production code with more than 40 students a week in React, TypeScript, Node.js and SQL, and guided their apps onto Azure.</p>',[]),
('sprint','Aug 2025','August to September 2025','Then I went on a run',None,['carmgmt','carapi','caradvisor','udp','orderbook','minigames','clipboard','aiprep']),
('dallas','2026','February 2026 to now','Co-founder and founding engineer, MetaMinds','<p>I run a tutoring company in Dallas–Fort Worth, and I built and deploy its whole platform: the website, the student and parent portal, and a library of learning games.</p><p class="go"><a href="https://www.metamindsstemacademy.com" target="_blank" rel="noopener">Visit MetaMinds</a></p>',[]),
('spring','Spring','February to April 2026','And kept shipping',None,['tutor','anejo','sosa','piccolinas','realestate','soccer','mlb']),
('now','Now','Today','What should I build next?','<p>I’m building Student Vault, a Java and Spring Boot API, and I’m open to software engineering roles.</p><p class="go"><a href="#contact">Get in touch</a><a href="https://github.com/jfalconi-cavallini/student-database" target="_blank" rel="noopener">See Student Vault</a></p>',[]),
]
story=''.join(f'<div class="stop{" on" if i==0 else ""}" data-art="{a}"{" data-street=1" if ps else ""}><p class="when">{w}</p><h3>{h}</h3>{body or "<div class=pjs>"+"".join(pj(k) for k in ps)+"</div>"}</div>\n' for i,(a,_,w,h,body,ps) in enumerate(STOPS))
line=''.join(f'<button type="button" aria-label="{e(h)}"><span>{l}</span></button>' for a,l,w,h,body,ps in STOPS)
FAN=['carmgmt','sosa','mlb','aiprep','metaminds','soccer','piccolinas']
fan=''.join(f'<a href="#p-{k}" data-p="{k}" style="--k:{n-3}" aria-label="Go to {next(p[1] for g in GROUPS for p in g[3] if p[0]==k)}"><img src="images/{k}-s.webp" alt="" width="640" height="400"></a>' for n,k in enumerate(FAN))
t=open('template.html').read().replace('{{INDEX}}',idx).replace('{{GROUPS}}',groups).replace('{{FAN}}',fan).replace('{{JUMP}}',jump).replace('{{STORY}}',story).replace('{{LINE}}',line).replace('{{N}}',str(N))
open('index.html','w').write(t); print(N,'projects')
