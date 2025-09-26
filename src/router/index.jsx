import { createBrowserRouter } from "react-router";
import HomePage from "../pages/HomePage";
import Layout from "../components/Layout";
import AboutPage from "../pages/AboutPage";
import ErrorPage from "../pages/ErrorPage";
import {fetchProducts} from "../api/products";
import ProductsPage from "../pages/ProductsPage";

 const router=createBrowserRouter([
    {path:'/',element:<Layout />,
        
        children:[
            {index:true,element:<HomePage />},
            {path:'about',element:<AboutPage />},
            {path:'products',element:<ProductsPage />,
                loader:fetchProducts
            }
        ]
    },
    {path:'*',element:<ErrorPage />}
   
],{
    basename:'/react-router2'
}
)

export default router