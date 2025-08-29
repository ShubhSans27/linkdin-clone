import { useState } from "react"
import { handleError } from "../util";
import { useNavigate } from "react-router-dom";

export  function Signup(){
    const [signup , setSignup] = useState({
        name : ' ',
        email : ' ',
        password : ' ',
        role : '  '
    })
    const navigate = useNavigate();
    const handleChnage = (e) => {
        const {name , value}  = e.target 
        console.log(name , value);
        const copySignup = {...signup}
        copySignup[name] = value;
        setSignup(copySignup);
    } 
    const handleSignup = async (e)=>{
        e.preventDefault();
        const {name , email , password , role } = signup;
        if (!name.trim() || !email.trim() || !password.trim() || !role.trim()) {
            return handleError('All Credential is Required')
        }

        const response = await fetch("http://localhost:8080/auth/signup" ,  {
            method: "POST" ,
            headers: {
                  "Content-Type": "application/json",
            },
            body:JSON.stringify(signup)
        });
        const result = await response.json();
        const {success } = result;
        if(success){
            navigate('/login')
        }
    }
    return <>
     <div>
        <h1>Signup</h1>
        <div>
         <form onSubmit={handleSignup} >
         <input onChange={handleChnage} type="text" name="name" placeholder="Enter name" value={signup.name} />
         <br/>
          <input onChange={handleChnage}  type="text " name="email" placeholder="Enter email" value={signup.email} />
            <br/>
           <input onChange={handleChnage}  type="text" name="password" placeholder="Enter password" value={signup.password} />
             <br/>
          <br />
         <select name="role" value={signup.role} onChange= {handleChnage}>
          <option value="">Select Role</option>
          <option value="deliverer">Deliverer</option>
          <option value="customer">Costomer</option>
          </select>
          <br />
          <br/>
          <button >Signup</button>
          </form>
          </div>
     </div>
    </>
}