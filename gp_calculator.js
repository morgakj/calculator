const prompt =require("prompt-sync")();
console.log("grade point calculator")
score1=parseInt(prompt("enter your score:"));
score2=parseInt(prompt("enter your score:"));
score3=parseInt(prompt("enter your score:"));
score4=parseInt(prompt("enter your score:"));
score5=parseInt(prompt("enter your score:"));

credit_U1 = parseInt(prompt("enter your credit unit:"));
credit_U2= parseInt(prompt("enter your credit unit:"));
credit_U3 = parseInt(prompt("enter your credit unit :"));
credit_U4 = parseInt(prompt("enter your credit unit:"));
credit_U5 = parseInt(prompt("enter your credit unit :"));

 
 if(score1>=70 && score1 <=100){
    result1 =5;
 }
 else if(score1 >=60 && score1 <=69){
    result1=4;
 }
else if(score1 >=50 && score1 <=59){
    result1 =3;
}
else if(score1 >=45 && score1 <=49){
    result1 =2;

}
else if(score1 <45){
    result1 =0;

}
else{
    console.log("out of range")
}

 if(score2 >=70 && score2 <=100){
    result2 =5;
 }
 else if(score2 >=60 && score2 <=69){
    result2=4;
 }
else if(score2 >=50 && score2 <=59){
    result2 =3;
}
else if(score2 >=45 && score2 <=49){
    result2 =2;

}
else if(score2 <45){
    result2 =0;

}
else{
    console.log("out of range")
}
 if(score3 >=70 && score3 <=100){
    result3 =5;
 }
 else if(score3 >=60 && score3<=69){
    result3=4;
 }
else if(score3 >=50 && score3 <=59){
    result3 =3;
}
else if(score3 >=45 && score3 <=49){
    result3 =2;

}
else if(score3 <45){
    result3 =0;

}
else{
    console.log("out of range")
}
 if(score4>=70 && score4 <=100){
    result4 =5;
 }
 else if(score4 >=60 && score4 <=69){
    result4 =4;
 }
else if(score4 >=50 && score4 <=59){
    result4 =3;
}
else if(score4 >=45 && score4 <=49){
    result4 =2;

}
else if(score4 <45){
    result4 =0;

}
else{
    console.log("out of range")
}

 if(score5 >=70 && score5 <=100){
    result5 =5;
 }
 else if(score5 >=60 && score5 <=69){
    result5=4;
 }
else if(score5 >=50 && score5 <=59){
    result5 =3;
}
else if(score5 >=45 && score5 <=49){
    result5 =2;

}
else if(score5 <45){
    result5 =0;

}
else{
    console.log("out of range")
}



total_score =result1*credit_U1 + result2*credit_U2 + result3* credit_U3 + result4* credit_U4 + result5*credit_U5;
totalCedit_unit = credit_U1+ credit_U2 +credit_U3 + credit_U4 + credit_U5;
totalGp = total_score / totalCedit_unit;
console.log(totalGp)
 if (totalGp >=4.5 && totalGp <=5){
    console.log("first class")
 }
 else if(totalGp >=3.0 && totalGp <=4.49){
    console.log("second class upper");
 }
 else if(totalGp >=2 && totalGp <=2.9){
    console.log("second class lower")
 }

 else if(totalGp >=1 && totalGp <=1.9){
    console.log("degree pass")
 }
 else{
    console.log("fail")
 }