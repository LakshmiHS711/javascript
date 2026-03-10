// let obj = {};
// let obj2=Object();

// console.log("object1",obj);
// console.log("Object2", obj2);


// let newObject= {
//     name:"david",
//     city:"Bangalore",
//     country:"India",

// };
// console.log( newObject.name);
  
// newObject.state="KAR";
// console.log(newObject);
//object-key pair values


//object methods
let newObject= {
    name:"david",
    city:"Bangalore",
    country:"India",
    isEmployee:true,
    hello:function() { console.log("inside object function");

    },

};
console.log(Object.keys(newObject)); // to get only keys
console.log(Object.values(newObject)); // to get only the values
console.log(newObject.hello());//to acess the function

// assign method-to update the existing property and add the non existing property
let data = {
    name:"Johnson",
    age:10,// new key -value
};

Object.assign(newObject,data);
console.log('updated object', newObject);

//nesting
let newnameObject={
    name:"david",
    city:"Bangalore",
    country:"India",
    isEmployee:true,
    address:{
        street:"12 th street",
    },
    hello:function() { console.log("inside object function");

    },

};
console.log(newnameObject.address.street);

//array of object

let data1= [{name:'iPhone', price:30000},
    {name:'iPhone', price:30000},
    {name:'iPhone', price:30000},
{name:'iPhone', price:30000},
{name:'samsung', price:30000},
{name:'realme', price:30000},
];
// let data2=[];
// for(let i=0;i<data1.length;i++)
// {
//     if(data1[i].name=="iPhone")
//     {
//  data2.push(data1[i]);
//     }
// }
// console.log(data2);
// let updated =[];
// function filter(value)
// {
//     for( let i=0;i<value.length;i++)
//     {
//         if( data[i].name==="iPhone")
//         {
//             updated.push(data[i]);
//         }
//     }
//     return updated;
// }
// let filteredata = filter(value);
// console.log("i have filtered output");
// console.log(filteredata);

// for in loop
for( let key in newnameObject)
{
    console.log("key", key)
    console.log("vaue",newnameObject[key]);
    
}



//closures-retining outer variable even after outer for is closed
//lexical scope



//JSON-javascript object notation
