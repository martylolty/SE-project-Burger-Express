class ingredient extends furniture{
  constructor(l, tn){
    super(l, tn)
    this.location = l
    this.recipeID = tn
    this.ingredients = 10
  }

  display(){
    if(this.recipeID < params.recipe){
    this.exist = true
    fill("brown");
    rect(this.location.x, this.location.y, 25, 50);
    fill("red")
    circle(this.location.x + 12.5, this.location.y + 25, 10)
    }else if(this.recipeID > params.recipe){
      this.exist = false
    }
  }

  used(){
    this.ingredients = this.ingredients - 1
    if(this.ingredients < 1){
        Expenses += 50
      this.ingredients = 10
    }
  }

  count(){
    return this.ingredients
  }
  
}
