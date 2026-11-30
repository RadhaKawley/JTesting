function fetchUserData(userId){
    return new Promise((resolve,rejet)=>
    {
        setTimeout(()=>{
            if(userId){
                resolve({id:userId,name:"Json object"});
            }else{
                rejet(new Error("UserId not provided"));

            }   

        },1000);

    });
}
module.exports=fetchUserData