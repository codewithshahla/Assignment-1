let A=Number(prompt("enter a number:"));
if (A<0){
    console.log("negative number");
}
else if (A>0){
    console.log("positive number");
}
else{
    console.log("zero");
}
if (A%2==0){
    console.log("even");
}
else {
    console.log("odd");
}
if (A%3==0){
    console.log("divisible by 3");
}
else if(A%5==0){
    console.log("divisible by 5");
}
else if(A%3==0&&A%5==0){
    console.log("both 3 & 5");
}
else if(A%3!=0&&A%5!=0){
    console.log("neither 3 nor 5");
}
if(A>=1&&A<=7){
switch(A){
    case 1:
        console.log("monday");
        break;
    case 2:
        console.log("tuesday");
        break;
    case 3:
        console.log("wednesday");
        break;
    case 4:
        console.log("thursday");
        break;
    case 5:
        console.log("friday");
        break;
    case 6:
        console.log("saturday");
        break;
    case 7:
        console.log("sunday");
        break;
}
}
if (A>100){
    console.log("large number");
}
else if (A<0){
    console.log("skip divisibility check");
}