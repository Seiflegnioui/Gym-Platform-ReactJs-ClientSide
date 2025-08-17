export const filterByCategory=(name,backup,setter,value)=>{
    console.log(value)
    
    if(!value.value){
        setter(backup)
    }else{
        let FiltredData;
        switch(name){
            case('supplement'):
                FiltredData=backup.filter((i)=>i.sup_category==value.value);
            break;
            case('material'):
                FiltredData=backup.filter((i)=>i.materialcategory[0]._id==value.value);
            break;

        }
      
      setter(FiltredData)
    }

}