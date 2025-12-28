import { useState,useEffect } from "react";
import {useNavigate} from "react-router-dom";


export default function 
Login ({ onLogin}) {
    const [email,setEmail] = useState("");
    const [password,setPassword]=useState("");
    const navigate=useNavigate();

    useEffect (()=> {
        document.getElementById ("email")?.focus();
    },[]);

    const handleSubmit=(e) => {
        e.preventDefault();
        const ok = onLogin(email,password);
        if(ok) navigate ("/admin");
    };

    return (
        <div style ={{maxWidth:350, margin: "40px auto"}}>
            <h2>Login</h2>


            <form onSubmit={handleSubmit}>
                <input 
                id="email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)} required />


                <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)} required />



                <button type="submit">Login</button>
            </form>
        </div>
    );
}