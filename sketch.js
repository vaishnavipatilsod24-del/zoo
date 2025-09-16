class Animal{
  //special function that takes incoming parameters
  constructor(br="human", name="Nobody", lang="silence"){
    //personal properties
    this.breed = br;
    this.name = name
    this.language= lang 
     }
  //personal function
  talk(){
    print(this.language)
  }
  
    expressYourself(){
      print("Hello, I'm  "+this.breed+ ", I say"+ this.language)
    }
  
  

}
function setup(){
  //create black cat
  let blackCat = new Animal("Cat","Blacky"," Mewwww-www-ww")
 blackCat.talk();
  blackCat.expressYourself();
  
  
}