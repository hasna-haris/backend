// setTimeout(
//     ()=> {
//         console.log("hello world");
// },
// 5000  
// )



// const student ={
//     name :"john",
//     parent : {
//        name :"jsane",
//         age : 25
//     }
// }

// console.log ("programe started")

// try{
//     console.log(student.parent.name)
// }catch(e){
//     console.log("error occured")

// }

// console.log ("programe ended")


const isConnectionOk = true
console.log("starting the programe")    

const promise =new Promise(
(resolve,reject)=>{
    if( isConnectionOk){
        resolve([
         {id : 1,name: "hasna"},
         {id : 2,name: "hana" },
         {id : 3,name: "haniya"}
        ])
    }else {
       
        reject("connection failure")

    }
    }  ,2000);
    

promise.then(
    (res)=>{
        console.log(res)
     console.log("connection is okay")

}).catch(
    (e)=>{
        console.error(e)
        console.log(" connection failed")

}).finally(()=>{
    console.log(" ending")
})






function getDataFromDatabase(password){
    const promise=new Promise(
        (resolve,reject)=>{

        setTimeout(()=>{
            if (password=="123"){
                resolve(
                    [
                    {id : 1,name: "hasna"},
                    {id : 2,name: "hana" },
                    {id : 3,name: "haniya"}
                    ]
                )

            }else {
                reject("invalid p.w")
            }
            },3000) 
        }
    )
    return promise;
}
console.log("starting the programe")

getDataFromDatabase("123").then(
    (res)=>{
        console.log(res)
    }
).catch(
    (e)=>{
        console.log(e)
    }
)


//await
try{
    const result =await getDataFromDatabase("123"); 
    console.log (result)
}
catch(error){
    console.log("error occured" +" "+ error)
}
console.log("programe finished")
