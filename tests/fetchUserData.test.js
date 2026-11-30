const fetchUserData=require('../fetchUserData');
test("when UserId is supplied the JSON object of user is reqired",async()=>{
    const userId="user-id";
    const result=await fetchUserData(userId);
    expect(result).toEqual({
        id:userId,
        name:"Json object"
    })
})

test("when user Id is not supplied then error is thrown",async()=>{
    try{
        await fetchUserData();
        throw new Error("I don't expect to rech this line");

    }catch(error){
        expect(error.message).toBe("UserId not provided");
    }
})
/*Given/when /Then
AAA arrange action Assertion*/ 