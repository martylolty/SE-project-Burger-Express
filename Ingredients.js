"use strict"
class ingredient extends furniture{
  // Ingredient tables for employees to grab from
  constructor(l, tn){
    super(l, tn)
    this.location = l
    this.recipeID = tn
    this.ingredients = 10
  }

  // Displays the ingredient tables if they exist
  display(){
    if(this.recipeID < params.recipe){
    this.exist = true
    fill("brown");
    rect(this.location.x, this.location.y, 25, 50);
    fill(0, 128, 0)
    circle(this.location.x + 12.5, this.location.y + 25, 10)
    }else if(this.recipeID > params.recipe){
      this.exist = false
    }
  }

  // When an ingredient table is used enough, there will be a restock
  used(){
    this.ingredients = this.ingredients - 1
    if(this.ingredients < 1){
        Expenses += 50
      this.ingredients = 10
    }
  }

  // Used for calculation to find how many ingredients are left in total for all existing ingredient tables
  count(){
    return this.ingredients
  }
  
}
