import { NavLink } from "react-router-dom";

function Navbar(){
    return(
        <>
        <NavLink to="/about">about</NavLink>
          <NavLink to="/product">product</NavLink>
            <NavLink to="/productDetails">productdetails</NavLink>
             <NavLink to="/counter">counter</NavLink>
            
        </>
    )
}
export default Navbar;
