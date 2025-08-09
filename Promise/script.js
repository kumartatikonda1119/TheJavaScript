function pin(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve('user entered pin');
        }, 1000);
    });
}
function paymentGateway(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve('payment recived at gateway');
        }, 1000);
    });
}
function paymentRecieved(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve('payment recieved');
        }, 1000);
    });
}


async function paymentExecution() {
    try{

        
        console.log(await pin());
        console.log( await paymentGateway());
        console.log( await paymentRecieved());
    }
    catch(err){
        console.log(err);
    }
}

paymentExecution()





// pin().then( ()=>{
//     console.log('user have entered pin');
//     paymentGateway().then( ()=>{
//         console.log('money has entered into payment gateway');
//         paymentRecieved().then( ()=>{
//             console.log('payment recieved');
//         }

//         )
//     }

//     )
// }

// )