import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const db=createClient('https://aaxrzihkrlsjcahulxmu.supabase.co','sb_publishable_cgNkqlexojCejAYjopcwPQ_9y_ToQF5');
window.loginBabe=async()=>{const status=document.getElementById('loginStatus');status.textContent='Connexion…';try{const {data,error}=await db.auth.signInWithPassword({email:document.getElementById('email').value,password:document.getElementById('password').value});if(error)throw error;window.openBabe(data.user)}catch(e){status.textContent='Connexion impossible : '+e.message}};
window.logoutBabe=async()=>{await db.auth.signOut({scope:'local'});window.closeBabe()};
const {data}=await db.auth.getUser();if(data?.user)window.openBabe(data.user);
