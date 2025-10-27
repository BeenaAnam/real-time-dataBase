  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
  import { getAuth, createUserWithEmailAndPassword , signInWithEmailAndPassword , onAuthStateChanged , GoogleAuthProvider , signInWithPopup , signOut} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";

  const firebaseConfig = {
    apiKey: "AIzaSyCE00Iq-vCIz19uuD_CsB5S9TeJs9MKLgM",
    authDomain: "real-time-database-8ca56.firebaseapp.com",
    databaseURL: "https://real-time-database-8ca56-default-rtdb.firebaseio.com",
    projectId: "real-time-database-8ca56",
    storageBucket: "real-time-database-8ca56.firebasestorage.app",
    messagingSenderId: "395187705387",
    appId: "1:395187705387:web:c47ff0c77a3b963d6afc6e",
    measurementId: "G-48E6KVHVV4"
  };


  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const auth = getAuth(app)
  const provider =  new GoogleAuthProvider();

  // Sign Up code
  document.getElementById('signup')?.addEventListener('click',()=>{
    const email = document.getElementById('email').value ;
    const password = document.getElementById('password').value ;

    createUserWithEmailAndPassword(auth , email ,password)
    .then(()=>{
        alert('SignUp Successfully')
        window.location.href = 'user.html'
    })
    .catch((error)=>{
     alert(error.message)
    })
  })

  // login code

   document.getElementById('login')?.addEventListener('click',()=>{
    const email = document.getElementById('email').value ;
    const password = document.getElementById('password').value ;

    signInWithEmailAndPassword(auth , email ,password)
    .then(()=>{
        alert('Login Successfully')
        window.location.href = 'user.html'
    })
    .catch((error)=>{
     alert(error.message)
    })
  })

  // logout
document.getElementById('logout')?.addEventListener('click',()=>{
    signOut(auth)
    .then(()=>{
        alert('Logout Successfully')
        window.location.href = 'index.html'
    })
     .catch((error)=>{
     alert(error.message)
    })
})

document.getElementById('user-btn')?.addEventListener('click',()=>{
    window.location.href = 'chat.html'
})

function createMessageElement(data, messageId, currentUser) {
  const container = document.createElement("div");
  container.classList.add("message-container");

}