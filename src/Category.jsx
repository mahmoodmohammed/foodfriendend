import { TiThSmall } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { GiPressureCooker } from "react-icons/gi";
import { MdRestaurantMenu } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { PiHamburger } from "react-icons/pi";

 const Categories=[

    {

        id:1,
        name:"All",
        image:<TiThSmall className="w-[60px] h-[60px] text-green-600" />
    },
     {

        id:2,
        name:"breakfast",
        image:<MdOutlineFreeBreakfast className="w-[60px] h-[60px] text-green-600" />
    },
     {

        id:3,
        name:"soups",
        image:<TbSoup className="w-[60px] h-[60px] text-green-600" />
    },
     {

        id:4,
        name:"pasta",
        image:<GiPressureCooker className="w-[60px] h-[60px] text-green-600" />
    },
     {

        id:5,
        name:"main course",
        image:<MdRestaurantMenu className="w-[60px] h-[60px] text-green-600" />
    },
     {

        id:6,
        name:"pizza",
        image:<GiFullPizza  className="w-[60px] h-[60px] text-green-600"/>
    },
     {

        id:7,
        name:"burger",
        image:<PiHamburger className="w-[60px] h-[60px] text-green-600" />
    }

]

export default Categories;