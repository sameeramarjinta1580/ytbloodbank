import React,{useState,useRef} from 'react'
import {Eye,Pencil,Trash2,FileDown,Download,X} from 'lucide-react'
import excel from 'write-excel-file'
import {download} from './receipt'

export default function Records({records,update,groups,t}){
 const [filters,set]=useState({}),[page,go]=useState(1),[row,select]=useState({}),[mode,change]=useState('')
 const dialog=useRef()
 const fields={name:t('Name','नाव'),phone:t('Mobile','मोबाईल'),group:t('Blood group','रक्तगट'),district:t('District','जिल्हा'),registered:t('Registered','नोंदणी दिनांक'),age:t('Age','वय'),gender:t('Gender','लिंग'),email:t('Email','ईमेल'),city:t('City','शहर'),state:t('State','राज्य'),before:t('Donated before?','पूर्वी रक्तदान केले आहे का?'),date:t('Last donation','शेवटचे रक्तदान'),urgent:t('Emergency availability','आपत्कालीन उपलब्धता')}
 const keys=Object.keys(fields)
 const answers=t(['Yes','No'],['होय','नाही'])
 const options={group:groups,gender:t(['Female','Male','Other','Prefer not to say'],['स्त्री','पुरुष','इतर','सांगू इच्छित नाही']),before:answers,urgent:answers}
 const display=(r,k)=>k!=='group'&&options[k]?options[k][r[k]-1]||'':r[k]
 const results=records.filter(r=>Object.entries(filters).every(([k,v])=>!v||(k==='search'?(r.name+' '+r.phone).toLowerCase().includes(v.trim().toLowerCase()):r[k]===v)))
 const pages=Math.max(1,Math.ceil(results.length/10)),current=Math.min(page,pages)
 const filter=k=>({value:filters[k]||'',onChange:e=>{set({...filters,[k]:e.target.value});go(1)}})
 function open(r,m){select(r);change(m);dialog.current.showModal()}
 function save(e){
  e.preventDefault()
  if(mode==='edit'&&records.some(r=>r.id!==row.id&&r.phone===row.phone))return alert(t('Blood donor already exists','रक्तदाता आधीच नोंदणीकृत आहे'))
  update(mode==='delete'?records.filter(r=>r.id!==row.id):records.map(r=>r.id===row.id?row:r))
  dialog.current.close()
 }
 function exportRows(){
  const header=keys.map(k=>({value:fields[k],fontWeight:'bold',backgroundColor:'#672d10',color:'#ffffff'}))
  return excel([header,...results.map(r=>keys.map(k=>({type:String,value:display(r,k)})))],{fileName:'donors.xlsx',stickyRowsCount:1,columns:keys.map(()=>({width:25}))})
 }
 const action=t('Actions','कृती'),edit=t('Edit','संपादन'),remove=t('Delete','हटवा'),view=t('View','पहा')
 return <div className="overview records">
 <div className="heading"><h1>{t('Donor data','रक्तदाता माहिती')}</h1><span>{t('Sample data','नमुना माहिती')}</span></div>
 <div className="panel">
 <div className="heading"><h3 aria-live="polite">{results.length} / {records.length} {t('donors','रक्तदाते')}</h3>
 <button disabled={!results.length} onClick={exportRows}><Download size={16}/>{t('Export Excel','एक्सेल डाउनलोड')}</button></div>
 <div className="filters">
 <label>{t('Search donors','रक्तदाता शोधा')}<input type="search" placeholder={t('Name or mobile number','नाव किंवा मोबाईल क्रमांक')} {...filter('search')}/></label>
 {['group','district'].map(k=><label key={k}>{fields[k]}<select {...filter(k)}><option value="">{t('All','सर्व')}</option>{(k==='group'?groups:[...new Set(records.map(r=>r.district))].sort()).map(v=><option key={v}>{v}</option>)}</select></label>)}
 <label>{fields.registered}<input type="date" {...filter('registered')}/></label>
 <button className="plain" onClick={()=>{set({});go(1)}}>{t('Reset','रीसेट')}</button></div>
 <table><thead><tr>{[...Object.values(fields).slice(0,5),action].map(v=><th key={v}>{v}</th>)}</tr></thead>
 <tbody>{results.slice((current-1)*10,current*10).map(r=><tr key={r.id}>
 {keys.slice(0,5).map(k=><td key={k} data-label={fields[k]}>{k==='group'?<b>{r[k]}</b>:k==='registered'?r[k].split('-').reverse().join('/'):r[k]}</td>)}
 <td data-label={action}><div className="tools">{[[Eye,view,()=>open(r,'view')],[Pencil,edit,()=>open(r,'edit')],[FileDown,'PDF',()=>download(r,r.group,r.registered)],[Trash2,remove,()=>open(r,'delete')]].map(([Icon,title,fn])=><button key={title} aria-label={title+' '+r.name} title={title} onClick={fn}><Icon size={17}/></button>)}</div></td>
 </tr>)}</tbody></table>
 {!results.length&&<p>{t('No matching donors. Try resetting the filters.','नोंद आढळली नाही. फिल्टर रीसेट करा.')}</p>}
 <div className="heading pager"><button disabled={current===1} onClick={()=>go(current-1)}>{t('Previous','मागे')}</button>{current} / {pages}<button disabled={current===pages} onClick={()=>go(current+1)}>{t('Next','पुढे')}</button></div>
 </div>
 <dialog ref={dialog}><form onSubmit={save}>
 <div className="heading"><h3>{mode==='delete'?remove+' '+row.name+'?':mode==='edit'?edit:row.name}</h3><button type="button" aria-label="Close" onClick={()=>dialog.current.close()}><X size={18}/></button></div>
 {mode!=='delete'&&<div className="details">{keys.filter(k=>k!=='date'||row.before==='1').map(k=>{
 const props={value:row[k]||'',required:!['gender','email','date'].includes(k),onChange:e=>select({...row,[k]:e.target.value})}
 return <label key={k}>{fields[k]}{mode==='view'||k==='registered'?<div>{display(row,k)||'—'}</div>:options[k]?<select {...props}>{k==='gender'&&<option value="">—</option>}{options[k].map((v,i)=><option key={v} value={k==='group'?v:i+1}>{v}</option>)}</select>:<input {...props} name={k} type={({age:'number',date:'date',email:'email',phone:'tel'})[k]||'text'} min={k==='age'?1:undefined} max={k==='age'?120:k==='date'?row.registered:undefined} pattern={k==='phone'?'[6-9][0-9]{9}':'.*\\S.*'}/>}</label>
 })}</div>}
 {mode!=='view'&&<button>{mode==='delete'?remove:t('Save changes','बदल जतन करा')}</button>}
 </form></dialog></div>
}
