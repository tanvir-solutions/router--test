import { Outlet } from "react-router";
import Header from "../header/Header";
import Sideber from "../Sidebar/Sideber";
import Footer from "../Footar/Footer";



const Root = () => {
    return (
        <div>
            <Header></Header>
            <div className="flex gap-15 ">
                <Sideber></Sideber>
                <Outlet>  </Outlet>
                
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;