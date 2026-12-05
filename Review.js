"use strict"
class ReviewC {
  // Reviews pop up  in the management bar with different results depending on how the customer rates the service
  constructor(star, x, y) {
    this.star = star;
    this.transparency = 0;
    this.fadeIn = true;
    this.finished = false;
    this.x = x;
    this.y = y;

    this.maxX = 1275 - this.x
    this.maxY = 775 - this.y
    this.pause = false

    // Chooses a random review from the list of specific staar reviews depending on their rating
    if (this.star == 1) {
      this.comment = star1[floor(random(0, star1.length))];
    } else if (this.star == 2) {
      this.comment = star2[floor(random(0, star2.length))];
    } else if (this.star == 3) {
      this.comment = star3[floor(random(0, star3.length))];
    } else if (this.star == 4) {
      this.comment = star4[floor(random(0, star4.length))];
    } else if (this.star == 5) {
      this.comment = star5[floor(random(0, star5.length))];
    }
  }

  // Displays the text, then slowly fades out. Can be paused to read better
  display() {
    textSize(12)
    textAlign(LEFT);
    fill(0, 0, 0, this.transparency);
    if (this.y < 715){
    text(this.comment, this.x, this.y, this.maxX, this.maxY);}
    if (this.fadeIn && !this.pause) {
      this.transparency += 1.5;
      if (this.transparency > 256) {
        this.fadeIn = false;
      }
    } else if (!this.fadeIn && !this.pause) {
      this.transparency -= 2;
    }
    if (this.transparency <= 0){
      this.finished = true
    }
    textAlign(CENTER);
    
  }
  // Pausing and unpausing variables to read reviews easier
   freeze(){
    this.pause = true
  }
  unfreeze(){
    this.pause = false
  }
  
}
