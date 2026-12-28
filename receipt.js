import first from './base0.png?inline'
import second from './base1.png?inline'
export const bases=[first,second].map(picture)
import {PDFDocument} from 'pdf-lib'
import template from './pledge.pdf?inline'

export async function download(data,group,submitted,config=read()){
 const pdf=await PDFDocument.load(template)

 const canvas=document.createElement('canvas')
 canvas.width=420*4
 canvas.height=596*4
 const c=canvas.getContext('2d')
 c.scale(4,4)
 await document.fonts.load('500 10px "Noto Sans Devanagari Variable"','रक्तदान')
 c.font='500 10px Arial,"Noto Sans Devanagari Variable"'
 c.fillStyle=c.strokeStyle='#153d61'
 function field(value,x,row,width){
  if(config.hidden.some(i=>boxes[i][0]===x&&Math.abs(boxes[i][1]-265-row*31.5)<1))return
  if(value)c.fillText(value,x+1,289+row*31.5,width-3)
 }
 const date=value=>value?.split('-').reverse().join('/')
 field(data.name,27,0,216)
 field(date(submitted),255,0,140)
 field(data.age,27,1,61)
 field(['','स्त्री','पुरुष','इतर','सांगू इच्छित नाही'][data.gender],100,1,96)
 field(data.group==='9'?'माहित नाही':group,208,1,187)
 field(data.phone,27,2,143)
 field(data.email,182,2,213)
 field(data.city,27,3,121)
 field(data.district,160,3,113)
 field(data.state,285,3,110)
 if(data.before==='1')field(date(data.date),160,4,103)
 function tick(x,y){
  c.lineWidth=1.45
  c.beginPath();c.moveTo(x+1,y+4);c.lineTo(x+3,y+6.5);c.lineTo(x+8,y);c.stroke()
 }
 if(!config.hidden.includes(10))tick(data.before==='1'?27:75,409)
 if(!config.hidden.includes(12))tick(data.urgent==='1'?275:323,409)
 // The registration form requires explicit contact consent before submission.
 tick(37,452)
 for(const index of [0,1]){
  if(index)c.clearRect(0,0,420,596)
  await paint(c,index,config)
  const modified=index===0?['title','size','color','pledge']:['benefit1','benefit2','benefit3']
  const flatten=config.image||config.left||(!index&&config.hidden.length)||modified.some(k=>config[k]!==defaults[k])
  if(flatten){
   c.globalCompositeOperation='destination-over'
   c.drawImage(await bases[index],0,0,420,595.28)
   c.globalCompositeOperation='source-over'
   pdf.removePage(index)
   pdf.insertPage(index,[420,595.28])
  }else if(index)continue
  const page=pdf.getPage(index)
  const layer=await pdf.embedPng(canvas.toDataURL())
 page.drawImage(layer,{x:0,y:page.getHeight()-596,width:420,height:596})
 }
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([await pdf.save()],{type:'application/pdf'}))
 link.download='Yashwant-Sankalp-Patra.pdf'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
import logo from './logo.jpg?inline'
export const defaults={
 title:'संकल्प पत्र',pledge:'मी स्वेच्छेने, कोणत्याही दबावाशिवाय, वैद्यकीयदृष्ट्या पात्र ठरल्यानंतर अधिकृत रक्तकेंद्राच्या मार्गदर्शनाखाली रक्तदान करण्याचा संकल्प करीत आहे. गरजू रुग्णांच्या मदतीसाठी शक्य तेव्हा रक्तदान करीन आणि इतरांनाही रक्तदानासाठी प्रेरित करीन.',
 benefit1:'अपघातग्रस्त, शस्त्रक्रिया होणारे रुग्ण, गंभीर अशक्तपणा आणि प्रसूतीतील रक्तस्राव अशा गरजांमध्ये रक्त उपयुक्त ठरते.',
 benefit2:'रक्तदानापूर्वी हिमोग्लोबिन, रक्तदाब आणि आरोग्यविषयक पात्रता तपासली जाते.',
 benefit3:'गमावलेल्या द्रवाची भरपाई साधारण २४–३६ तासांत होते. लाल रक्तपेशी पुन्हा तयार होण्यास काही आठवडे लागतात.',
 size:30,color:'#eb5200',left:false,image:'',hidden:[]
}
const key='sankalp-v1'
let active
export function read(){
 try{return active||JSON.parse(localStorage.getItem(key))||defaults}catch{return active||defaults}
}
export function save(value){
 active=value
 try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}
}
export const boxes=[[27,265,216],[255,265,140],[27,296,61],[100,296,96],[208,296,187],[27,328,143],[182,328,213],[27,359,121],[160,359,113],[285,359,110],[27,391,121],[160,391,103],[275,391,120]]
export async function picture(src){
 const img=new Image();img.src=src;await img.decode();return img
}
export async function paint(c,index,o){
 await document.fonts.load('700 12px "Noto Sans Devanagari Variable"','रक्तदान')
 c.fillStyle='white'
 if(o.left||o.image){
  const img=await picture(o.image||logo)
  c.fillRect(332,12,64,61)
  if(o.left){
   c.fillRect(20,16,230,55)
   c.fillStyle='#983800';c.font='700 16px "Noto Sans Devanagari Variable"'
   c.fillText('यशवंत प्रतिष्ठान, रावेर',96,42)
   c.font='500 10px "Noto Sans Devanagari Variable"'
   c.fillText(index?'रक्तदानाविषयी माहिती':'स्वेच्छा रक्तदान जनजागृती उपक्रम',96,61)
  }
  const scale=57/Math.max(img.width,img.height)
  c.drawImage(img,(o.left?56:364)-img.width*scale/2,42-img.height*scale/2,img.width*scale,img.height*scale)
 }
 function paragraph(k,x,y,width,height,bg){
  if(o[k]===defaults[k])return
  c.fillStyle=bg;c.fillRect(x,y,width,height)
  c.fillStyle='#432311'
  for(let size=10;size>=8;size-=.5){
   c.font='500 '+size+'px Arial,"Noto Sans Devanagari Variable"'
   const lines=['']
   for(const word of o[k].split(/\s+/)){
    const line=(lines.at(-1)+' '+word).trim()
    if(c.measureText(line).width>width-4)lines.push(word)
    else lines[lines.length-1]=line
   }
   if(lines.length*(size+3)<=height-1){
    lines.forEach((line,i)=>c.fillText(line,x+2,y+size+1+i*(size+3),width-4))
    return
   }
  }
  throw Error(k)
 }
 if(!index){
  c.fillStyle='white'
  for(const i of o.hidden){const [x,y,w]=boxes[i];c.fillRect(x-1,y,w+2,30)}
  if(['title','size','color'].some(k=>o[k]!==defaults[k])){
   c.fillRect(23,80,374,51);c.fillStyle=o.color
   c.font='700 '+o.size+'px Arial,"Noto Sans Devanagari Variable"'
   c.textAlign='center';c.fillText(o.title,210,105+o.size*.32,364);c.textAlign='left'
  }
  paragraph('pledge',38,164,351,67,'#fff2e6')
 }else{
  paragraph('benefit1',55,211,338,31,'white')
  paragraph('benefit2',55,273,338,29,'white')
  paragraph('benefit3',55,330,338,36,'white')
 }
}
