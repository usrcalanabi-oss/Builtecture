import {NextRequest,NextResponse} from 'next/server';
export const runtime='nodejs';
const attempts=new Map<string,{count:number;start:number}>();
export async function POST(req:NextRequest){
 try{
  const ip=req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'unknown';const now=Date.now();const old=attempts.get(ip);
  if(old&&now-old.start<10*60*1000&&old.count>=4)return NextResponse.json({error:'Too many enquiries. Please try again in a few minutes.'},{status:429});
  attempts.set(ip,!old||now-old.start>=10*60*1000?{count:1,start:now}:{count:old.count+1,start:old.start});
  const body=await req.json();if(body.website)return NextResponse.json({ok:true});
  const {name,phone,email,projectType,packageInterest,location,message}=body;
  if(!name||!phone||!location||typeof name!=='string'||typeof phone!=='string'||typeof location!=='string')return NextResponse.json({error:'Please complete your name, phone number and project location.'},{status:400});
  if(!/^[6-9]\d{9}$/.test(phone.replace(/\D/g,'')))return NextResponse.json({error:'Please enter a valid 10-digit mobile number.'},{status:400});
  if(message&&String(message).length>500)return NextResponse.json({error:'Please keep your message within 500 characters.'},{status:400});
  const key=process.env.RESEND_API_KEY,recipient=process.env.OWNER_EMAIL;if(!key||!recipient)return NextResponse.json({error:'Enquiry email is not configured yet. Please contact us on WhatsApp.'},{status:503});
  const entities:Record<string,string>={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'};const safe=(v:unknown)=>String(v??'').replace(/[&<>"]/g,c=>entities[c]||c);
  const fields=[['Name',name],['Phone',phone],['Email',email||'Not provided'],['Project type',projectType],['Package interest',packageInterest],['Location',location],['Message',message||'Not provided']];
  const html='<h2>New Builtecture Projects enquiry</h2>'+fields.map(([k,v])=>'<p><b>'+k+':</b> '+safe(v)+'</p>').join('');
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.RESEND_FROM_EMAIL||'Builtecture Website <onboarding@resend.dev>',to:[recipient],reply_to:email||undefined,subject:'New project enquiry — '+name,html})});
  if(!response.ok)return NextResponse.json({error:'We could not send your enquiry right now. Please try WhatsApp instead.'},{status:502});
  return NextResponse.json({ok:true});
 }catch{return NextResponse.json({error:'Something went wrong. Please try again.'},{status:500});}
}