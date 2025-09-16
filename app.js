// CHAPTER NO SEVETEN TO TWENTY

// 1)
// var emptyArray = Array (3);
// console.log(emptyArray);

// 2)
// var multiArry = Array(3);
// multiarry[0] = Array(0 , 1 , 2 , 3)
// multiarry[1] = Array(1 , 0 , 1 , 2)
// multiarry[2] = Array(2 , 1 , 0 , 1)

// console.log(multiArry);
// document.write(multiarry[0].join( " "),"<br>")
// document.write(multiarry[1].join( " "),"<br>")
// document.write(multiarry[2].join( " "),"<br>")

// 3)
// for(var i = 1; i<=10;i++){
//     console.log(i);
// }

// 4) 
// var num =+prompt("Enter a number to show its multiplication table");
// var range =+prompt("Enter lenght of table");
// document.write("Multiplication table ",num,"<br>" );
// document.write("lenght of table is ",range,"<br><br>");

// for(i = 1; i<=range; i++){
//     document.write(num," x ",i," = ",range*i,"<br>");
// }

// 5)
// var fruits =["apple","banana","orange","strawberry"];

// document.write("Element of index 0 is: ",Fruits[0],".<br>");
// document.write("Element of index 1 is: ",Fruits[1],".<br>");
// document.write("Element of index 2 is: ",Fruits[2],".<br>");
// document.write("Element of index 3 is: ",Fruits[3],".<br>");

// 6)
// var counting = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];

// document.write("<h2>Counting:</h2>",counting," . <br>");

// var reverse = counting.slice().reverse();
// document.write("<h1>Reverse counting:</h1>",reverse," . <br>");
// document.write("<h2>Even:</h2>  ");

// for (var i = 0; i <  counting.length;  i++){
//     if(counting[i]%2===0){
//    document.write(counting[i]," ");
//  }
//    }
// document.write("<h2> Odd:</h2>  ");
// var odd = counting.slice();

// for (var i = 0; i <  odd.length;  i++){
//     if(odd[i] % 2 ==!0){
//         document.write(odd[i]," ");
//     }
// }

// document.write("<h2> Series:</h2> ")
// var series = counting.slice();
// for (var i = 0; i < series.length; i++){
//     if(series[i] % 2 == 0){
//         document.write(series[i],"K"," ")
//     }
// }

// 7)
// var bakeryitems = ["cake","applepie","cookies","chips","patties"];
// var UserInput = prompt("Welcome to Khan's Bakery. What do you want to order sir/ma'am?");
// var matchFound = "no";

// for (var i = 0; i < bakeryitems.length; i++) {
//     if (UserInput.toLowerCase() === bakeryitems[i].toLowerCase()) { 
//         matchFound = "yes";
//         console.log(bakeryItems[i], "is available at index", i, "in our bakery");
//         break; 
//     }
// }

// if (matchFound === "no") {
//     console.log(UserInput, "is not available in our bakery");
// }

// 8)
// var Number1 = [24,53,78,91,12]

// document.write("Array items: ",Number1 ,"<br><br>");
// num = Number1.slice()

// var largestnum = Math.max(...num);
// document.write("largest number :",largestnum,"<br>");

// 9)
// var number2 = Number1.slice();
// var smallestnumber = Math.min(...number2);
// document.write("Array item",smallestnumber,"<br><br>");

// document.write("Smallest Number :",smallestnumber,"<br>");

// 10)
// var table = 5;

// for(i = 1; i<=100; i++){
//     document.write(table," x ",i," = ",table * i,"<br>");
// }