import { createBrowserRouter } from "react-router-dom";
import Home from "../components/home";
import About from "../components/about";
import Product from "../components/product";
import ProductDetails from "../components/productDetails";
import Counter from "../components/counter";


   export const routes=createBrowserRouter([
        {
            
            element:<Home/>,
            path:"/",
            children: [
                {
                    element:<About/>,
                    path:"/about"
                },
                {
                  element:<Product/>,
                    path:"/product"   
                },
                {
                    element:<ProductDetails/>,
                    path:"/productdetails"   
                },
                {
                    element :<Counter/>,
                    path:"/counter"
                }
            ]
        }
    ]
    )
