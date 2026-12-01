import { users } from "@/services/user.service.js";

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

// Decorator fectory
