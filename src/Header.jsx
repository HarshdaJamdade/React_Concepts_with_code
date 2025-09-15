import { Login,Profile, Userkey } from "./Login";
import { Exersise } from "./Test";


function Header()
{
    return <div>
        <h3>header file</h3>
        <Login />
        <Profile />
        <Exersise />
        <h1>{Userkey}</h1>
    </div>
}

export default Header;
