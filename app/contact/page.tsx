'use client';
import {useSearchParams} from 'next/navigation';
import {useState} from 'react';
export const dynamic = 'force-dynamic';
import {Phone,MessageCircle,MapPin,Mail,Building2} from 'lucide-react';
import {site} from '@/config/site';
const packages=['Classic','Standard','Premium','Not sure'];
export default function ContactPage(){
 const params=useSearchParams(); const initial=(params.get('package')||'').toLowerCase();
 const [form,setForm]=useState({name:'',phone:'',email:'',type:'Residential',package:packages.find(x=>x.toLowerCase()===initial)||'Not sure',location:'',message:'',website:''});
 const [errors,setErrors]=useState<Record<string,string>>({}); const [sent,setSent]=useState(false);
 const change=(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>)=>setForm({...form,[e.target.name]:e.target.value});
 function submit(e:React.FormEvent){e.preventDefault();if(form.website)return;const next:Record<string,string>={};
 if(form.name.trim().length<2)next.name='Please enter your full name.';
 if(!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g,'')))next.phone='Enter a valid 10-digit Indian mobile number.';
 if(form.email&&!/^\S+@\S+\.\S+$/.test(form.email))next.email='Enter a valid email address.';
 if(form.location.trim().length<2)next.location='Please enter your project location.';
 if(form.message.length>500)next.message='Keep your message within 500 characters.';
 setErrors(next);if(Object.keys(next).length)return;setSent(true);}
 const message=encodeURIComponent('Hello Builtecture Projects, I would like to enquire about a project.\nName: '+form.name+'\nPhone: '+form.phone+'\nEmail: '+(form.email||'Not provided')+'\nProject: '+form.type+'\nPackage: '+form.package+'\nLocation: '+form.location+'\nMessage: '+(form.message||'Not provided'));
 return <><section className="pagehero"><div className="wrap"><p className="eyebrow !text-white">START A CONVERSATION</p><h1 className="mt-3">Let’s plan your project</h1><p>Share a few details and contact our team directly.</p></div></section><section className="section"><div className="wrap grid lg:grid-cols-[1.2fr_.8fr] gap-8 items-start">
 <div className="card p-6 md:p-8"><h2 className="text-2xl">Project enquiry</h2><p className="muted mt-2 mb-6">Fields marked * are required. Your details will be prepared for WhatsApp submission.</p>{sent?<div className="rounded-xl bg-[#eaf4fc] p-6"><h3>Thank you. We have received your request.</h3><p className="muted mt-2">Send the prepared enquiry to Builtecture Projects using WhatsApp to complete your submission.</p><a className="btn whatsapp mt-5" href={'https://wa.me/'+site.whatsapp+'?text='+message} target="_blank" rel="noreferrer"><MessageCircle/>Send enquiry on WhatsApp</a><button className="block text-blue font-bold mt-5" onClick={()=>setSent(false)}>Edit details</button></div>:<form onSubmit={submit} noValidate className="grid sm:grid-cols-2 gap-4">
 {(['name','phone','email'] as const).map(k=><label className="field" key={k}>{k==='name'?'Full name *':k==='phone'?'Phone *':'Email (optional)'}<input name={k} value={form[k]} onChange={change} placeholder={k==='name'?'Your name':k==='phone'?'10-digit mobile number':'you@example.com'}/>{errors[k]&&<span className="text-red-600 text-xs">{errors[k]}</span>}</label>)}
 <label className="field">Project type<select name="type" value={form.type} onChange={change}>{['Residential','Commercial','Design only','Renovation','Other'].map(x=><option key={x}>{x}</option>)}</select></label>
 <label className="field">Package interest<select name="package" value={form.package} onChange={change}>{packages.map(x=><option key={x}>{x}</option>)}</select></label>
 <label className="field sm:col-span-2">Project location *<input name="location" value={form.location} onChange={change} placeholder="Area / town, district"/>{errors.location&&<span className="text-red-600 text-xs">{errors.location}</span>}</label>
 <label className="field sm:col-span-2">Message (optional)<textarea name="message" rows={4} maxLength={500} value={form.message} onChange={change} placeholder="Tell us briefly about your project."/><span className="text-right muted text-xs">{form.message.length}/500</span>{errors.message&&<span className="text-red-600 text-xs">{errors.message}</span>}</label>
 <div aria-hidden="true" className="hidden"><input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={change}/></div>
 <button className="btn primary sm:col-span-2" type="submit">Review & prepare enquiry <MessageCircle size={18}/></button>
 </form>}</div>
 <aside className="card p-6 md:p-8"><div className="flex items-center gap-4"><img src="/logo.jpg" alt="Builtecture Projects logo" width="64" height="64" className="rounded-full"/><div><h2 className="text-xl">Builtecture Projects</h2><p className="muted text-sm">Architecture · Engineering · Construction</p></div></div><div className="mt-7 space-y-5"><a className="flex gap-3 items-center font-semibold" href={site.callLink}><Phone className="text-blue"/>+91 94476 99566</a><a className="btn whatsapp w-full" href={site.whatsappLink} target="_blank" rel="noreferrer"><MessageCircle/>Chat on WhatsApp</a><p className="flex gap-3"><MapPin className="text-blue shrink-0"/>Malappuram, Kerala</p><p className="flex gap-3"><Mail className="text-blue shrink-0"/>Email: TBC</p><p className="text-sm muted">Working hours: Please contact us to confirm availability.</p></div><div className="mt-7 rounded-xl overflow-hidden"><iframe title="Map of Malappuram, Kerala" src="https://www.google.com/maps?q=Malappuram%2C%20Kerala&output=embed" width="100%" height="220" loading="lazy" className="border-0"/></div></aside>
 </div></section></>}
