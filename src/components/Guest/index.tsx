import {useState} from "react";
import SignIn from "./SignIn.tsx";
import SignUp from "./SignUp.tsx";

const Gues = () => {
    const [isSignIn, setIsSignIn] = useState<boolean>(true);

    return (
        <div>
            {isSignIn ? <SignIn/> : <SignUp/>}
            <button
                onClick={() => setIsSignIn(!isSignIn)}>
                Switch to {isSignIn ? 'Sign Up' : 'Sign In'}
            </button>
        </div>
    );
};

export default Gues;