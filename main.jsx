import Dashboard from "./Dashboard"
import {download} from './receipt'
import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {UserRound,MapPin,HeartPulse,Languages,ArrowRight,Menu,Download} from 'lucide-react'
import logo from './logo.jpg'
import '@fontsource-variable/noto-sans-devanagari'
import './style.css'
const url='https://ykbloodbank.com/yashwantpratistan/'
function App(){
 const [admin,setAdmin]=useState(location.pathname==="/admindonor" || location.hash==="#admin" || document.title.startsWith("Admin"))
 const [mr,M]=useState(false),[open,O]=useState(false),[data,D]=useState({}),[msg,S]=useState('')
 const t=(a,b)=>mr?b:a
 const links=['','panchsutri.html','about.html','sanchalak-mandal.html','#initiatives','contact.html'].map((x,i)=><a key={i} href={url+x}>{t(['Home','Panchasutri','About Us','Our Board','Initiatives','Contact Us'],['मुख्यपृष्ठ','पंचसूत्री','आमच्याविषयी','संचालक मंडळ','उपक्रम','संपर्क करा'])[i]}</a>)
 const brand=<a className="brand" href={url}><img src={logo}/><div>यशवंत प्रतिष्ठान, रावेर<small>सेवा है यज्ञकुंड ।<br/>समिधा सम हम जले ।।</small></div></a>
 const today=new Date().toLocaleDateString('sv-SE')
 const rows=[]
 function field(name,label,hint='',opts={},choices){
 rows.push([label,choices?choices[data[name]-1]:data[name]])
 const props={name,required:true,value:data[name]||'',onChange:e=>{S('');D({...data,[name]:e.target.value})},...opts}
 return <label>{label}{props.required&&<b> *</b>}{choices?<select {...props}><option value="">{hint}</option>{choices.map((v,i)=><option key={i} value={i+1}>{v}</option>)}</select>:<input {...props} placeholder={hint}/>}</label>
 }
 const yes=[t('Yes','होय'),t('No','नाही')]
 const registration=<>
 <article><section><div><strong>✦　{t('YASHWANT PRATISHTHAN, RAVER','यशवंत प्रतिष्ठान, रावेर')}</strong>
 <h1>{t('Blood Donor Registration','रक्तदाता नोंदणी')}</h1>{t('Join our donor registry so we can reach you when someone needs blood.','गरजेच्या वेळी आम्हाला तुमच्याशी संपर्क साधता यावा यासाठी नोंदणी करा.')}</div>
 <svg viewBox="0 0 360 180" aria-hidden="true">
 <defs><linearGradient id="red" x2=".7" y2="1"><stop stopColor="#ff7956"/><stop offset="1" stopColor="#be131a"/></linearGradient></defs>
 {[70,81,92].map(r=><circle key={r} cx="190" cy="91" r={r} stroke="#ffc17255" strokeDasharray={r===81?'2 5':''} fill="none"/>)}
 <path d="M190 14C178 40 138 74 138 107a52 52 0 00104 0C242 74 202 40 190 14" fill="url(#red)" stroke="#ffaf78" strokeWidth="2"/>
 <path d="M190 134Q143 99 174 91Q184 89 190 100Q198 87 209 92Q234 103 190 134" fill="#fff6de"/>
 <path d="M0 111H50l8 -14 10 32 11 -64 11 46H165M215 111H275l8 -23 8 43 10 -32 7 12H360" stroke="#ffda93" strokeWidth="2.5" fill="none"/>
 <g fill="#ffda93">{[[104,40],[266,50],[65,153],[314,73]].map(([x,y])=><path key={x} transform={'translate('+x+' '+y+')'} d="M-8 -2H-2V-8H2V-2H8V2H2V8H-2V2H-8Z"/>)}</g></svg></section></article>
 <form onSubmit={e=>{e.preventDefault();S(today);O(false);window.scrollTo(0,0)}}>
 <aside>{t('Demo only. Use sample details. Nothing is saved.','ही चाचणी आहे. काल्पनिक माहिती भरा. माहिती जतन होणार नाही.')}</aside>
 <h2><UserRound/>{t('Personal details','वैयक्तिक माहिती')}</h2>
 <div className="grid">
 {field('name',t('Full name','पूर्ण नाव'),t('Enter full name','पूर्ण नाव लिहा'),{pattern:'.*\\S.*'})}
 {field('phone',t('Mobile number','मोबाईल क्रमांक'),t('10-digit mobile number','१० अंकी क्रमांक'),{type:'tel',pattern:'[6-9][0-9]{9}',maxLength:10})}
 {field('group',t('Blood group','रक्तगट'),t('Select blood group','रक्तगट निवडा'),{},['A+','A−','B+','B−','AB+','AB−','O+','O−',t("I don’t know",'माहित नाही')])}
 {field('age',t('Age in years','वय (वर्षे)'),'',{type:'number',min:1,max:120})}
 {field('gender',t('Gender','लिंग'),t('Select gender','लिंग निवडा'),{required:false},t(['Female','Male','Other','Prefer not to say'],['स्त्री','पुरुष','इतर','सांगू इच्छित नाही']))}
 {field('email',t('Email address','ईमेल'),t('Optional','ऐच्छिक'),{type:'email',required:false})}
 </div>
 <h2><MapPin/>{t('Location','पत्ता')}</h2><div className="grid">
 {field('city',t('Village or city','गाव किंवा शहर'))}{field('district',t('District','जिल्हा'))}{field('state',t('State','राज्य'))}</div>
 <h2><HeartPulse/>{t('Donation details','रक्तदानाची माहिती')}</h2><div className="grid">
 {field('before',t('Donated blood before?','पूर्वी रक्तदान केले आहे का?'),t('Select','निवडा'),{},yes)}
 {data.before==='1'&&field('date',t('Last donation (optional)','शेवटचे रक्तदान (ऐच्छिक)'),' ',{type:'date',max:today,required:false})}
 {field('urgent',t('Available for emergencies?','आपत्कालीन रक्तदानासाठी उपलब्ध आहात का?'),t('Select','निवडा'),{},yes)}</div>
 <p><label><input required type="checkbox"/> {t('I agree to Yashwant Pratishthan storing my details and contacting me about blood donation.','यशवंत प्रतिष्ठानने माझी माहिती जतन करण्यास व रक्तदानासाठी संपर्क साधण्यास माझी संमती आहे.')} *</label></p>
 <button>{t('Register as a donor','नोंदणी करा')} <ArrowRight size={18}/></button>
</form></>
 return <div lang={mr?'mr':'en'}>
 <header><section>{brand}<nav className={open?'show':''}>{links}</nav><button type="button" onClick={()=>M(!mr)}><Languages size={18}/>{t('मराठी','English')}</button><button className="menu" aria-label="Menu" onClick={()=>O(!open)}><Menu/></button></section></header>
 {admin ? <Dashboard t={t} exit={()=>{setAdmin(false);document.title="Blood Donor Registration";window.scrollTo(0,0)}}/> : msg ? <main>
 <HeartPulse size={76}/>
 <h1>{t('Thank you, ','धन्यवाद, ')}{data.name}!</h1>
 <p>{t('Your willingness to donate blood could help someone in urgent need.','तुमच्या रक्तदानाच्या तयारीमुळे गरजू रुग्णाला वेळेत मदत मिळू शकते.')}</p>
 <div className="summary">{[rows[2],rows[6],rows[1]].map(([k,v])=><div key={k}>{k}<b>{v}</b></div>)}</div>
 <p>{t('This demo hasn’t saved your details. Download a copy for your records.','या चाचणीत माहिती जतन केलेली नाही. तुमच्या नोंदीसाठी प्रत डाउनलोड करा.')}</p>
 <button onClick={()=>download(data,rows[2][1],msg).catch(()=>alert(t('Download failed. Please retry.','पुन्हा प्रयत्न करा.')))}><Download size={19}/>{t('Download Marathi PDF','पीडीएफ डाउनलोड करा')}</button>
 <button className="back" onClick={()=>{D({});S('');scrollTo(0,0)}}>{t('Back to registration','नोंदणी पृष्ठावर परत जा')}</button>
 </main> : registration}
 <footer><section>{brand}<div>{links}</div><div>{t('Kilbil Academy, Burhanpur Road, Raver, Jalgaon','किलबिल अकॅडमी, बर्हाणपूर रोड, रावेर, जि. जळगाव')}<a href="tel:+918208001565">+91 82080 01565</a><a href="tel:+919423986265">+91 94239 86265</a><a href="mailto:yashwantpratishthan@gmail.com">yashwantpratishthan@gmail.com</a></div></section></footer></div>
}
createRoot(document.querySelector('#root')).render(<App/>)
