import { MdDashboard } from "react-icons/md";
import { IoLogOut } from "react-icons/io5";
import { GiGymBag } from "react-icons/gi";
import { MdMenuBook } from "react-icons/md";
import { MdOutlineSlowMotionVideo } from "react-icons/md";
import { FaBowlFood } from "react-icons/fa6";
import { FaPlusCircle } from "react-icons/fa";



export const data =[
    {name:'Dashboard',path:'/dashboard',icon:<MdDashboard/>,submenu:[
        {sub:'Global Stas',icon:<MdDashboard/>,path:'/suplemnts/add'},
      
       
    ]},
    {name:'Suplements',path:'/suplements',icon:<FaBowlFood/>,submenu:[
        {sub:'Add Supplement',icon:<FaPlusCircle/>,path:'/suplements/add'},

    ]},
    {name:'Material',path:'/material',icon:<GiGymBag/>,submenu:[
        {sub:'Categories',icon:<FaPlusCircle/>,path:'/material/categories'},
        {sub:'Add Category',icon:<FaPlusCircle/>,path:'/material/category/add'},
        {sub:'Add Materials',icon:<FaPlusCircle/>,path:'/material/add'},

    ]},
    {name:'Clients Orders',path:'/administration/orders',icon:<MdOutlineSlowMotionVideo/>,submenu:[]},
    {name:'Coaches Requests',path:'/administration/coaches',icon:<MdMenuBook/>,submenu:[]},
    {name:'Log Out',path:'/logout',icon:<IoLogOut/>,submenu:[]},
]