import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { GiFullPizza } from "react-icons/gi";
import { CiBowlNoodles } from "react-icons/ci";
import { GiHamburger } from "react-icons/gi";
import { MdOutlineFoodBank } from "react-icons/md";


 const Categories = [
    {
        id: 1,
        name: "All",
        icon: <TiThSmallOutline className="w-[60px] h-[60px] text-green-600" />

    },
    {
        id: 2,
        name: "Brakfast",
        icon: <MdOutlineFreeBreakfast className="w-[60px] h-[60px] text-green-600" />

    },
    {
        id: 3,
        name: "Soup",
        icon: <LuSoup className="w-[60px] h-[60px] text-green-600" />


    },
    {
        id: 4,
        name: "pasta",
        icon: <CiBowlNoodles className="w-[60px] h-[60px] text-green-600" />



    },
    {
        id: 5,
        name: "Main_course",
        icon: < MdOutlineFoodBank className="w-[60px] h-[60px] text-green-600" />



    },
    {
        id: 6,
        name: "pizza",
        icon: <GiFullPizza className="w-[60px] h-[60px] text-green-600" />

    },
    {
        id: 7,
        name: "Burger",
        icon: <GiHamburger className="w-[60px] h-[60px] text-green-600" />

    },

]
export default Categories