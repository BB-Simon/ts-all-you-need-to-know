// 1. What is a decorator?
// A decorator is a special function that can be attached
// to a class or one of its members to modify its behavior
// or attach additional information (metadata).

// Key takeaway: A decorator is an ordinary function with
// a special position in the language's class
// declaration syntax.

function Logger(target: Function) {
  console.log(`Class name ${target.name}`);
}

// @Logger
// class UserService {
//   getUsers() {
//     return [];
//   }
// }

// Unders T extends new (...args: any[]) => {} means that T is a constructor function that can be called with any number of arguments and returns an object. This is a common pattern used in TypeScript to create decorators that can be applied to classes.
function Test<T extends new (...args: any[]) => {}>(target: T) {
  console.log(`Class name ${target.name}`);
  return target;
}

class User {
  constructor(name: string) {}
}

class Product {
  constructor() {}

  info() {}
}

// Test(User); // ?
// Test(Product); // ?
// Test({}); // ?
// Test("hello"); // ?
// Test(String); // ?

// Class decorator that adds a timestamp property to the class

function AddTimeStamp<T extends new (...args: any[]) => {}>(target: T) {
  return class extends target {
    createdAt = new Date();
  };
}

@AddTimeStamp
class UserService {
  getUsers() {
    return [];
  }
}

const user = new UserService();

// Decorator fectory  to pass arguments to our decorator
function Role(role: string) {
  // Outer function: decorator factory
  return function (target: Function) {
    // Inner function: actual decorator
    console.log(`Role ${role}`);
    console.log(`Class name ${target.name}`);
  };
}

@Role("admin") // Returns the actual decorator
class AdminService {}
