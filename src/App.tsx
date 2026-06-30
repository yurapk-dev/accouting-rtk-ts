import './App.css'
import Profile from "./components/Profile";
import Guest from "./components/Guest";
import {Navigate, Route, Routes} from "react-router";


function App() {

const token = '';

    return (
        <Routes>
            {/*         <Route path={'/'} element={<Guest/>}/>*/}
            {/*         <Route path={'profile'} element={<Profile/>}/>*/}
            <Route path="/" element={token ? <Navigate to="/profile" replace /> : <Guest/>}/>
            <Route path="/profile" element={token ? <Profile/> : <Navigate to="/" replace/>}/>
        </Routes>
    );

}

export default App
