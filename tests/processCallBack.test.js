const processCallBack=require('../processCallBack');
test("when supplied will a callbackfunction then call back funtion is called twice",()=>{
    const callbackFuntion=jest.fn();
    processCallBack(callbackFuntion);
    expect(callbackFuntion).toHaveBeenCalled();//mocking 
    expect(callbackFuntion).toHaveBeenCalledWith("Hello");
    expect(callbackFuntion).toHaveBeenCalledWith("Goodbye");
})

test("when supplied will a callbackfunction then call back funtion is called twice(without mocking)",()=>{
    const args=[];
    const callbackFuntion=(argument)=>{
        args.push(argument);
    }
    processCallBack(callbackFuntion);
    expect(args).toEqual(["Hello","Goodbye"]);
})