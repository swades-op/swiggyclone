import Resturentheader from "./Resturentheader";
import {Outlet} from "react-router";

export default function Secondaryhome() {
    return (
        <div>
            <Resturentheader />
           <Outlet/>
        </div>
    );
}
           
        