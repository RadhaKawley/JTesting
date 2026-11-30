const fetchFromApi=require('./fetchFromApi');
const userData=(userId)=>{
    if(!userId){
        return Promise.reject(new Error("No user Id supplied"));
    }
    return fetchFromApi(userId);
}
module.exports=userData;