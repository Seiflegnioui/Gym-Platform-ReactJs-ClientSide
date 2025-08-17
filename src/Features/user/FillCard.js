import { useNavigate } from "react-router-dom"
import axiosClient from "../../api/axiosClient"


const myAxios = axiosClient()
export const fillCard = async(data,collection,qty)=>{
    try {
      const Order = {...data,qty}
      await myAxios.post("/card",{
         Order,collection
       })

      
    } catch (error) {
      if(error.response.status == 401){
        return {needsRedirection:true}
      }
    }}