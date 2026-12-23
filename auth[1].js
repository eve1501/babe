import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const db=createClient('https://aaxrzihkrlsjcahulxmu.supabase.co','sb_publishable_cgNkqlexojCejAYjopcwPQ_9y_ToQF5');
window.loginBabe=async()=>{const status=document.getElementById('loginStatus');status.textContent='Connexion…';try{const {data,error}=await db.auth.signInWithPassword({email:document.getElementById('email').value,password:document.getElementById('password').value});if(error)throw error;window.openBabe(data.user)}catch(e){status.textContent='Connexion impossible : '+e.message}};
window.logoutBabe=async()=>{await db.auth.signOut({scope:'local'});window.closeBabe()};

window.babePhotos=async()=>{const {data,error}=await db.storage.from('babe-photos').list('',{limit:100});if(error)throw error;const out={};for(const f of data||[]){if(!/\.(png|webp|jpg|jpeg)$/i.test(f.name))continue;const r=await db.storage.from('babe-photos').createSignedUrl(f.name,3600);if(r.data)out[f.name.split('.')[0]]=r.data.signedUrl}return out};
window.babeUpload=async(file,name)=>{const ext=file.name.split('.').pop().toLowerCase();if(!['png','webp','jpg','jpeg'].includes(ext))throw Error('Format non accepté');const {error}=await db.storage.from('babe-photos').upload(name+'.'+ext,file,{upsert:true});if(error)throw error};

const {data}=await db.auth.getUser();if(data?.user)window.openBabe(data.user);
