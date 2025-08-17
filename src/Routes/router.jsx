import { createBrowserRouter } from "react-router-dom";
import GuestLayout from "../Layouts/GuestLayout";
import Register from "../Components/Register";
import Login from "../Components/Login";
import Confirmation from "../Components/Confirmation";
import NotFound from "../Components/Exeptions/NotFound";
import AdminLayout from "../Layouts/AdminLayout";
import Dashboard from "../Components/admin/dashboard";
import UserLayout from "../Layouts/UserLayout";
import Home from "../Components/Store";
import Unauthorized from "../Components/Exeptions/Unauthorized";
import General from "../Components/Home/General";
import Index from "../Components/admin/Suplements/Index";
import ProgramsIndex from "../Components/admin/Programs/Index";
import TrainingIndex from "../Components/admin/Training/Index";
import MaterialIndex from "../Components/admin/Material/Index";
import MaterialAdd from "../Components/admin/Material/Add";
import MaterialUpdate from "../Components/admin/Material/Update";
import Add from "../Components/admin/Suplements/Add";
import Update from "../Components/admin/Suplements/Update";
import IndexCategory from "../Components/admin/Material/Category/IndexCategory";
import AddCategory from "../Components/admin/Material/Category/AddCategory";
import OrdersIndex from "../Components/admin/orders/Index";
import HomeLayout from "../Layouts/HomeLayout";
import Store from "../Components/Store";
import Show from "../Components/user/Supplements/Show";
import ShowMaterial from "../Components/user/Material/Show";
import ProductsLayout from "../Layouts/ProductsLayout";
import Form from "../Components/user/Order/Form";
import Card from "../Components/user/Order/Card";
import Request from "../Components/Coachs/Request";
import Test from "../api/Test";
import MyOrders from "../Components/user/Order/MyOrders";
import NotifIndex from "../Components/user/Notifications/Index";
import CoachLogin from "../Components/Coachs/CoachLogin";
import CoachesIndex from "../Components/admin/Coachs/Index";
import CoachShow from "../Components/admin/Coachs/Show";
import CoachLayout from "../Layouts/CoachLayout";
import CoachHome from "../Components/Coachs/Home"
import PostDetails from "../Components/posts/PostDetails";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      { path: "/", element: <General /> },
      { path: "/coach/cv", element: <Request /> },
    ],
  },
 
  {
    path: "/",
    element: <GuestLayout />,
    children: [
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/confirmation/:id",
        element: <Confirmation />,
      },
    
    ],
  },
  {
    path: "/",
    element: <CoachLayout />,
    children: [
      {
        path: "/coach/home",
        element: <CoachHome />,
      },
      {
        path: "/coach/post/:id",
        element: <PostDetails />,
      },
     
    ],
  },
  {
    path: "/",
    element: <AdminLayout />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/suplements",
        element: <Index />,
      },
      {
        path: "/suplements/add",
        element: <Add />,
      },
      {
        path: "/suplements/update/:id",
        element: <Update />,
      },
     
      {
        path: "/material/categories",
        element: <IndexCategory />,
      },
      {
        path: "/material/category/add",
        element: <AddCategory />,
      },
      {
        path: "/training",
        element: <TrainingIndex />,
      },
      {
        path: "/material",
        element: <MaterialIndex />,
      },
      {
        path: "/material/add",
        element: <MaterialAdd />,
      },
      {
        path: "/material/update/:id",
        element: <MaterialUpdate />,
      },

      {
        path: "/administration/orders",
        element: <OrdersIndex />,
      },
      {
        path: "/administration/coaches",
        element: <CoachesIndex />,
      },
      {
        path: "/administration/coach/:id",
        element: <CoachShow />,
      },
    ],
  },
  {
    path: "/",
    element: <UserLayout />,
    children: [
      {
        path: "/store",
        element: <Store />,
      },
    ],
  },

  {
    path: "/",
    element: <ProductsLayout />,
    children: [
      {
        path: "/supplement/:id",
        element: <Show />,
      },
      {
        path: "/material/:id",
        element: <ShowMaterial />,
      },
      {
        path: "/order/:id",
        element: <Form />,
      },
      {
        path: "/mycard",
        element: <Card />,
      },
      {
        path: "/myorders",
        element: <MyOrders />,
      },
      {
        path: "/notification/:id",
        element: <NotifIndex />,
      },
      {
        path: "/post/:id",
        element: <PostDetails />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
  {
    path: "/404",
    element: <NotFound />,
  },
  {
    path: "/401",
    element: <Unauthorized />,
  },
]);
