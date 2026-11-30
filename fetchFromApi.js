const fetchFromApi=(usreId)=>{
 return new Promise((resolve)=>{
    setTimeout(()=>{
resolve({id:usreId,name:`User${usreId}`})
    },1000);
 })
}
module.exports=fetchFromApi;