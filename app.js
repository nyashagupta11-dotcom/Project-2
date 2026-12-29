num =prompt("enter a max range");
random=Math.floor(Math.random() *num)+1;
guess=prompt("enter a random no");
while(true){
    if (guess=="quit"){
        console.log("you quit");
        break;
    }
    if (guess==random){
        console.log("you guessed right");
        break;
    }
    else if(guess<random) {
         guess=prompt("your guess is small");
    }
    else{
        guess=prompt("your guess is large");
    }
    
  console.log ("the random number is "+random);  

}  