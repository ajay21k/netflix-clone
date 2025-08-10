
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
    createUserWithEmailAndPassword, 
    getAuth,
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth"
import {addDoc, collection, getFirestore} from "firebase/firestore"
import { toast } from "react-toastify";
const firebaseConfig = {
  apiKey: "AIzaSyB7bGrOok6q2syhvkxcWyOe-wDpAEyyLl4",
  authDomain: "netflix-clone-216b4.firebaseapp.com",
  projectId: "netflix-clone-216b4",
  storageBucket: "netflix-clone-216b4.firebasestorage.app",
  messagingSenderId: "132690154069",
  appId: "1:132690154069:web:e9db7a027933ab5647badc",
  measurementId: "G-84B77WP9ZW"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app)
const db =  getFirestore(app)

const signup = async (name,email,password)=>{
    try{
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db,"user"),{
            uid:user.uid,
            name,
            authProvider:"local",
            email,
        })
    }
    catch(error){
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "))
    }
    
}

const login =async (email,password)=>{
        try{
            await signInWithEmailAndPassword(auth,email,password)
        }
        catch(error){
            console.log(error);
            toast.error(error.code.split('/')[1].split('-').join(" "))
        }
}

const logout = ()=>{
    signOut(auth);
}

export {auth,db,login,signup,logout};