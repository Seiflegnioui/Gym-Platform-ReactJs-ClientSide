    import axiosClient from "../api/axiosClient"

    let options = []
    export const GetCategoriesAsOptions = async()=>{
        const myAxios = axiosClient()
        try {
            const {data}=await myAxios.get('/materialcategory')
            data.forEach((item)=>
            options = [...options,{value:item._id,label:item.name}]
            )
            }catch(err){
                console.log(err);
            }
    
            

        return options
    }