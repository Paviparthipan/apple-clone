// // to fine odd or even number



// for (let i = 1; i <= 5; i++) {
//     let numStore = '';

//     for (let j = 1; j <= i; j++) {
//         numStore += j;
//     }console.log(numStore);


// }


// for( let k = 4; k>=1; k--)
// {

// let numStore = '';

// for(let l=1; l<=k; l++){
//    numStore += l;
// }console.log(numStore);



//  }



// for(let i= 1; i<= 5; i++)
// {
//     let str = '';
//     for(let j= 1; j<=i; j++){
//         str += i;
//     }console.log(str);

// }

// Print a multiplication table for numbers 1 to 5 like this:
// 1  2  3  4  5
// 2  4  6  8 10
// 3  6  9 12 15
// 4  8 12 16 20
// 5 10 15 20 25

// for (i = 1; i<=5; i++){
//     let num = ' ';
//     for(j=1; j <=5; j++){
//  num = num + (i *j) +" ";
//     }console.log(num);


// }

// for (i = 1; i<=5; i++){
//     let num = ' ';
//     for(j=1; j <=i; j++){
//  num = num + (i *j) +" ";
//     }console.log(num);


// }

// for (i = 5; i>=1; i--){
//     let num = ' ';
//     for(j=1; j <=i; j++){
//  num = num + (i*j) +" ";
//     }console.log(num);


// }
// let count =1;
// for (let i = 1; i <=5 ; i++) {
//   let num = '';
//   for(let j= 1; j<= i; j++){
//     num += count + " ";
//     count ++
//   }
//   console.log(num);

// }
// let count =1;
// let n=5;
// for (let i = 1; i <=5 ; i++) {
//   let num = '';
// for(k=1; k=n-1; k--){
//     let num ='#';
// }  

//   for(let j= 1; j<= i; j++){
//     num += count + " ";
//     count ++
//   }

//   console.log(num);  
// }






// let count = 1;
// let n = 5;
// for (let i = 1; i <= 5; i++) {
//     let str = '';

//     for (let k = i; k <= n - 1; k++) {

//         str = str + ' ';
//     }


//     for (let j = 1; j <= i; j++) {
//         str += count + " ";
//         count++
//     } console.log(str);


// }


// fibonachi seris 0 1 1 2 3 5 8 
// let a = 0;
// let b = 1;
// for ( let n= 3; n<=10; n++){
//     console.log(n-b + n-2);
    
// }
let a = 0;
let b = 1;
for (let i = 1; i <= 10; i++) {
  console.log(a);                     // print the current Fibonacci number
  let next = a + b;                   // calculate next
  a = b;                              // shift forward
  b = next;
}




