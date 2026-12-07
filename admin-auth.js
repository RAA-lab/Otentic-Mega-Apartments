/* Firebase Authentication gate. Credentials must never be saved in this source file or a hidden repository file.
   Configure a Firebase web app here (client config is public), and create staff accounts through a trusted admin workflow. */
const firebaseConfig={apiKey:'',authDomain:'',projectId:'',appId:''};
function startAdmin(){
 const gate=document.getElementById('authGate'),shell=document.getElementById('adminShell'),form=document.getElementById('loginForm'),error=document.getElementById('authError'),help=document.getElementById('authHelp');
 const submit=form.querySelector('button[type="submit"]');
 const configured=Object.values(firebaseConfig).every(value=>typeof value==='string'&&value.trim().length>0);
 if(!configured||!window.firebase){help.textContent='Staff sign-in is not configured yet. Add the Firebase web app configuration to admin-auth.js, enable Email/Password sign-in, and create staff accounts in Firebase. Never store passwords in this repository.';submit.disabled=true;return}
 try{firebase.initializeApp(firebaseConfig)}catch(errorValue){error.textContent='Could not initialize authentication. Check the Firebase web app configuration.';submit.disabled=true;return}
 const auth=firebase.auth();
 form.addEventListener('submit',async event=>{event.preventDefault();error.textContent='';submit.disabled=true;try{await auth.signInWithEmailAndPassword(form.elements.email.value.trim(),form.elements.password.value)}catch{error.textContent='Sign-in failed. Check your details or contact the property manager.'}finally{submit.disabled=false}});
 auth.onAuthStateChanged(user=>{
   if(!user){shell.hidden=true;gate.hidden=false;return}
   gate.hidden=true;shell.hidden=false;document.getElementById('signedInEmail').textContent=user.email||'Staff';
   if(!document.querySelector('script[data-admin-app]')){const script=document.createElement('script');script.src='admin.js';script.dataset.adminApp='true';document.body.appendChild(script)}
 });
 document.getElementById('signOut').addEventListener('click',()=>auth.signOut());
}
document.addEventListener('DOMContentLoaded',startAdmin);