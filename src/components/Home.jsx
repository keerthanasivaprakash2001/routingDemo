import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Home(){
    return (
        <>
        <h1>welcome to home page</h1>
        <Navbar />
        <Outlet />
        </>
    )
     
}
export default Home;
