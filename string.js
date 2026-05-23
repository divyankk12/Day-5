let str = 'abcdefgh'
let arr = [1,2,3,4,5,4,2,3,8]

// let rev = str.split('').reverse().join('')
// console.log(rev);


// let rev = ''
//     for (let i = str.length - 1; i >= 0; i--) {
//         rev += str[i]
//     }

// console.log(rev);

/*for (let i = 0; i < arr.length; i++) {
    console.log(i)
    for (let j = i+1 ; j < arr.length; j++) {
        if(arr[i] == arr[j]){
            arr.splice(i ,1)
        }
    } 
}

console.log(arr) */

let isprime = true
function prime(num) {

   for(let i = num-1; i>2; i--) {
     if(num%i == 0){
       isprime = false
    }
   }
   if(isprime){
    console.log('prime')
   }else{
    console.log('not a prime');
    
   }
}

console.log(prime(13));



