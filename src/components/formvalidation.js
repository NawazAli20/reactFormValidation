import { useState } from "react";


function FormValidation(){
    const [username, setUsername] = useState(""); 
    const [userpassword, setUserpassword] = useState(""); 

    const [usernameReq, setUsernameReq] = useState({
        longEnough: true,
        onlylowerdigits: true
    })    

    const [passReq, setpassReq] = useState({
        longEnough: true,
        specialChar: true,
        upperCase: true,
        hasDigit: true
    });

    function userNameValid(){
        const userNameReqs ={
            longEnough: username.length>=6,
            onlylowerdigits: /^[a-z0-9]+$/.test(username)
        }
        setUsernameReq(userNameReqs); 

        return userNameReqs.longEnough && userNameReqs.onlylowerdigits;
    }

    function userPassValid(){
        const userPassReqs ={
            longEnough: userpassword.length>=8,
            specialChar: /[@#$%]/.test(userpassword),
            upperCase: /[A-Z]/.test(userpassword),
            hasDigit: /[0-9]/.test(userpassword)
        }
        setpassReq(userPassReqs); 

        return userPassReqs.longEnough && userPassReqs.specialChar && userPassReqs.upperCase && userPassReqs.hasDigit;
    }

    function handleSubmit(e){
        if (!userNameValid() ||  !userPassValid())
            e.preventDefault(); 
    }
    
    return(
        <>
            <h2>User information:</h2>
            
            <form onSubmit={handleSubmit} action="https://wp.zybooks.com/form-viewer.php" method="post" target="_blank">
                <p>
                <label htmlFor="username">Name:</label>
                <input type="text" className="leftPush"
                id="username"
                name="username"
                placeholder="john12"
                value={username||""}
                onChange={(e)=>setUsername(e.target.value)}
                />
               

                {/* Name requirement error handling */}
                {!usernameReq.longEnough && <span className="error">Username must be atleast six characters long</span>}
                {!usernameReq.onlylowerdigits && <span className="error">Username must be only lower case letters and digits</span>}
                </p>

                <p>
                 <label htmlFor="userpassword">Password:</label>
                <input type="password"
                id="userpassword"
                name="userpassword"
                value={userpassword||""}
                onChange={(e)=>setUserpassword(e.target.value)}
                />
               
                {/* Password requirement error handling */}
                {!passReq.longEnough && <span className="error"> Password must be at least eight characters long</span>}
                {!passReq.specialChar && <span className="error">Password must have  at least one special character of @,#,$,%</span>}
                {!passReq.upperCase && <span className="error">Password must have at least one uppercase character</span>}
                {!passReq.hasDigit && <span className="error">Password must have at least one digit</span>}
                 </p>

                <button type="submit">Send</button>
            </form>
        </>
    );
}

export default FormValidation;