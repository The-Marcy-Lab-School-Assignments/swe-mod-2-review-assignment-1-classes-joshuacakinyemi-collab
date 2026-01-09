# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Song` and a `MediaItem` have an inheritance relationship because "a song is a type of media item". Meanwhile a team and player have a composition relationship because "a team has many players".

1. A `Car` class and an `Engine` class, where a car contains an engine
2. A `Dog` class and an `Animal` class, where a dog is a type of animal
3. A `Classroom` class and a `Student` class, where a classroom contains multiple students
4. A `Rectangle` class and a `Shape` class, where a rectangle is a type of shape
5. A `Computer` class and a `CPU` class, where a computer contains a CPU
6. A `Manager` class and an `Employee` class, where a manager is a type of employee

### Response 1

1. A `Car` class and an `Engine` class have a composition relationship because a car can have multiple engines.
2. A `Dog` class and an `Animal` class have an inheritance relationship because a Dog is a type of Animal.
3. A `Classroom` class and an `Student` class have a composition relationship because a classroom can hold many students.
4. A `Rectangle` class and an `Shape` class have an inheritance relationship because a rectangle is a shape.
5. A `Computer` class and an `Cpu` class have a composition relationship because a Computer could have more than one CPUs.
6. A `Manager` class and an `Employee` class have an inheritance relationship because a Manager is a still an employee.


---

## Question 2

In Problem 1, you are asked to implement a `Song`, `Podcast`, and `Audiobook` classes that all extend the `MediaItem` base class. Each class has their own `play()` method. This demonstrates **polymorphism**.

In your own words, explain what polymorphism means and why it is useful. Use the `MediaItem` example from this assignment to support your explanation.

### Response 2

**Polymorphism** is when different **objects** share the same **interface**, but this same interface can be implemented differently in each object. This can be useful as you can **reuse** a method an object has, even if the method code was **modified**. 

```js
   const example = () => {

  const song = new Song("Bohemian Rhapsody", 354, "Queen");
  const podcast = new Podcast("Tech Talk", 2400, "Jane Smith", 42);
  const audiobook = new Audiobook("The Great Gatsby", 32400, "F. Scott Fitzgerald", "Jake Gyllenhaal");

  const mediaLibrary = [song, podcast, audiobook]; 

  mediaLibrary.forEach(media => {
    console.log(media.play()); // Each object invoke play() even though each method return a diffent output
  }); 

example()
/*
Output: 
Playing: Bohemian Rhapsody by Queen 
Playing: Tech Talk with host Jane Smith, Episode 42 
Playing: The Great Gatsby by F. Scott Fitzgerald, narrated by Jake Gyllenhaal
*/
```



---

## Question 3

In JavaScript classes, properties and methods can be either **instance-level** or **static**.

a) What is the difference between an instance property and a static property?

b) Give an example of when you would want to use a static property or method instead of an instance property or method.

### Response 3

a) An **instance property** is a data **characteristic** of a object created from a class. A **static property**, however, is a data property that is **connected** to all objects that **inherit** the properties from a class. While an instance keeps its value to that one instance, a static property **shares** its data with all instances.

b) An example of a static property is a list of `User` accounts; you can have access to all accounts made.

```js

class User {
  static allUser = [] // contain all acounts
  #password;
  
  constructor(name, password) {
    this.name = name;
    this.#password = password;

    User.allUser.push(this); // push accounts details to the static property
   }   
  }
```
