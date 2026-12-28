import Editor from './Editor'
import Records from './Records'
import React,{useState} from 'react'
import {LayoutDashboard,Users,FilePenLine,LogOut,CalendarDays,UserPlus,HeartPulse,ShieldCheck} from 'lucide-react'
import './dashboard.css'

const groups=['O+','B+','A+','AB+','O−','B−','A−','AB−']
const totals=[[396,338,260,115,53,42,31,13],[54,48,36,19,10,8,6,3],[6,4,3,2,1,1,1,0]]
const seed=[
 ['Anaya Patil','O+','Raver','10:42'],
 ['Om Deshmukh','B+','Jalgaon','10:28'],
 ['Neha Joshi','A−','Yawal','10:15'],
 ['Aditya More','AB+','Bhusawal','09:56'],
 ['Sneha Kale','O+','Raver','09:31'],
 ['Isha Pawar','B−','Savda','09:12']
]
const today=new Date(Date.now()+19800000).toISOString().slice(0,10)
function samples(){
 const result=[]
 const add=(group,date,name,city,time)=>{
  const id=result.length
  const district=city?'Jalgaon':['Jalgaon','Dhule','Nashik','Pune','Nandurbar'][id%5]
  const first='Asha Raj Nisha Shivani Kiran Riya Rohit Deepak Neel Aditi Ajay Maya Anil Meena Ravi Priya'.split(' ')
  const last='Patil More Kale Joshi Desai Shinde Pawar Kulkarni Jadhav Naik Patil Shah'.split(' ')
  result.push({id,name:name||first[id%16]+' '+last[Math.floor(id/16)%12],phone:String(9000000000+id),age:String(22+id%36),city:city||district,district,state:'Maharashtra',group,gender:'',email:'',before:id%2?'1':'2',urgent:id%3?'1':'2',date:'',registered:date,time:time||'08:'+String(59-id%60).padStart(2,'0')})
 }
 seed.forEach(([name,g,city,time])=>add(g,today,name,city,time))
 const day=Number(today.slice(-2))
 const date=d=>new Date(Date.parse(today)-d*86400000).toISOString().slice(0,10)
 for(const period of [2,1,0]){
  const pool=groups.flatMap((g,i)=>Array(totals[period][i]-(period===2?seed.filter(r=>r[1]===g).length:totals[period+1][i])).fill(g))
  let n=0
  while(pool.length){
   const offset=period===2?0:period===1?Math.min(day-1,1+Math.floor(n/9)):day+Math.floor(n/6)
   add(pool.splice((n++*73+17)%pool.length,1)[0],date(offset))
  }
 }
 return result
}
export default function Dashboard({t,exit}){
 const [records,update]=useState(samples)
 const [list,show]=useState(document.title.startsWith("Admin Editor")?"editor":document.title.startsWith("Admin Donors"))
 const counts=['',today.slice(0,7),today].map(prefix=>groups.map(g=>records.filter(r=>r.group===g&&r.registered.startsWith(prefix)).length))
 const recent=records.slice(0,6).map(r=>[r.name,r.group,r.city,r.time])
 const [period,setPeriod]=useState(0)
 const labels=t(['Total donors','This month','Today'],['एकूण रक्तदाते','या महिन्यात','आज'])
 const names=t(['All time','This month','Today'],['सर्व नोंदी','या महिन्यात','आज'])
 const icons=[Users,CalendarDays,UserPlus]
 const values=counts[period]
 return <div className="admin">
 <div className="rail">
 <div className="identity"><ShieldCheck/>{t('Admin panel','प्रशासक विभाग')}</div>
 <button aria-current={!list?'page':undefined} onClick={()=>{show(false);setPeriod(0)}}><LayoutDashboard/>{t('Dashboard','डॅशबोर्ड')}</button>
 <button aria-current={list===true?'page':undefined} onClick={()=>show(true)}><Users/>{t('Donor data','रक्तदाता माहिती')}</button>
 <button aria-current={list==="editor"?"page":undefined} onClick={()=>show("editor")}><FilePenLine/>{t('PDF format editor','पीडीएफ संपादक')}</button>
 <button onClick={exit}><LogOut/>{t('Exit demo','डेमोमधून बाहेर पडा')}</button>
 </div>
 {list==="editor"?<Editor t={t}/>:list?<Records {...{records,update,groups,t}}/>:<div className="overview">
 <div className="heading"><h1>{t('Donor dashboard','रक्तदाता डॅशबोर्ड')}</h1><span>{t('Sample data','नमुना माहिती')}</span></div>
 <div className="stats">{icons.map((Icon,i)=><button key={i} aria-pressed={period===i} onClick={()=>setPeriod(i)}><Icon/><div>{labels[i]}<em>{counts[i].reduce((a,b)=>a+b).toLocaleString('en-IN')}</em></div></button>)}</div>
 <div className="panel">
 <div className="heading"><h3>{t('Donors by blood group','रक्तगटानुसार रक्तदाते')}</h3><select aria-label={t('Period','कालावधी')} value={period} onChange={e=>setPeriod(+e.target.value)}>{names.map((n,i)=><option key={i} value={i}>{n}</option>)}</select></div>
 <div className="bars" aria-live="polite">{groups.map((g,i)=><div key={g}>{values[i]}<i style={{height:100*values[i]/Math.max(1,...values)+'px'}}/>{g}</div>)}</div>
 </div>
 <div className="panel">
 <div className="heading"><h3>{t('Recent registrations','अलीकडील नोंदणी')}</h3><HeartPulse color="#b34b13"/></div>
 <table><thead><tr>{t(['Donor name','Blood group','City','Today (IST)'],['नाव','रक्तगट','शहर','आज (IST)']).map(v=><th key={v}>{v}</th>)}</tr></thead>
 <tbody>{recent.map(([name,g,city,time])=><tr key={name+time}><td>{name}</td><td><b>{g}</b></td><td>{city}</td><td>{time}</td></tr>)}</tbody></table>
 </div></div>}</div>
}
