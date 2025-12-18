let multiArray = [[1,2,3], [1,0,1,2], [2,1,0,1]]

console.log(multiArray);


for (let i=0; i <= 10; i++) {
    console.log(i)
}


let tableNumber = +prompt('ENTER TABLE NUMBER');
let tableLength = +prompt('Enter Table Length');


for (let i = 1; i <= tableLength; i++ ) {

    console.log(tableNumber   + ' * ' +  i  + ' = ' +  tableNumber*i )
}


fruits = [ 'apple', 'banana', 'mango', 'orange', 'strawberry'];


for (let i=0; i < fruits.length; i++) {
    console.log(fruits[i]);
    console.log(`Element at index ${i} is ${fruits[i]}`)
};


document.write('Counting :')
for (let i = 1; i <= 15; i++) {    
    document.write (` ${i}, `)
};


document.write(' <br> Reverse Counting : ');

for(let i = 10; i >=  1; i--) {
    document.write(`${i},`)
};


let cookiArray = ['cake', 'apple pie', 'cookie', 'chips', 'patties'];


let cooki = prompt('Welcome to ABC Bakery, What do you want to order Sir/Madam');

let found = false;

for (let i= 0; i < cookiArray.length; i ++) {
    // console.log(cookiArray[i])

    if(cooki === cookiArray[i]){

        found = true;
        break;        
    } 
    }

    if (found) {
        console.log(`${cooki} IS AVAILABLE`)
    } else {
        console.log(`${cooki} IS NOT AVAILABLE`)
    };

    /////////////////////////////////////////////////////

    let largestNumber = [24, 53, 78, 91, 12];

    let largest = largestNumber[0];

    for (let i = 1; i < largestNumber.length; i++) {
        if(largestNumber[i] > largest) {
            largest = largestNumber[i];
        }
    };

    console.log('LARGEST NUMBER IS : ' + largest);

    let smallest = largestNumber[0];

    for (let i = 1; i < largestNumber.length; i++) {
        if(largestNumber[i] < smallest) {
            smallest = largestNumber[i];
        }
    };

    console.log('SMALLEST NUMBER IS : ' + smallest)

for (let i = 5; i <= 100; i += 5) {
    console.log(i);
}