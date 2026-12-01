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

// class User {
//   constructor(name: string) {}
// }

// class Product {
//   constructor() {}

//   info() {}
// }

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

// @AddTimeStamp
// class UserService {
//   getUsers() {
//     return [];
//   }
// }

// const user = new UserService();

// Decorator fectory  to pass arguments to our decorator
function Role(role: string) {
  // Outer function: decorator factory
  return function (target: Function) {
    // Inner function: actual decorator
    console.log(`Role ${role}`);
    console.log(`Class name ${target.name}`);
  };
}

// @Role("admin") // Returns the actual decorator
// class AdminService {}

// Method decorators
// A method decorator is applied to a class method.

// Lagecy code
// This is an example of a method decorator modifying the execution behavior of an existing method.
// One limitation: this version measures only synchronous execution. We'll improve it for asynchronous methods late
// function MeasureTime(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
//   const originalMethod = descriptor.value;

//   descriptor.value = function (...args: any[]) {
//     const start = performance.now();

//     const result = originalMethod.apply(this, args);

//     const end = performance.now();

//     console.log(`${propertyKey}: ${end - start}ms`);

//     return result;
//   };

//   return descriptor;
// }

// class UserService {
//   @MeasureTime
//   getUsers() {
//     console.log("Fetching users...");
//     return ["Simon", "John"];
//   }
// }

// const userService = new UserService();
// userService.getUsers();

// Property decorators
// A property decorator is applied to a class property.
// This is a simplified validation implementation.
//  A production version would also need to handle
// values such as 0, false, and empty strings
// according to the validation rules.

// Important concept: Property decorators are frequently
// used to collect metadata rather than directly modify
// the property.
const requiredProperties: string[] = [];

function Required(target: any, propertyKey: string) {
  requiredProperties.push(propertyKey);
}

class User {
  @Required
  name!: string;

  @Required
  email!: string;

  age!: number;
}

// console.log(requiredProperties);
function validateUser(user: any) {
  for (const property of requiredProperties) {
    if (!user[property]) {
      throw new Error(`${property} is required`);
    }
  }
}

// validateUser({
//   name: "Simon",
//   email: "",
// });

// Parameter decorators

// In the legacy system, a parameter decorator receives three arguments:

const requiredParams = new Map<string, number[]>();

function RequiredParam(target: any, propertyKey: string, parameterIndex: number) {
  const existing = requiredParams.get(propertyKey) ?? [];

  existing.push(parameterIndex);

  requiredParams.set(propertyKey, existing);
}

// class UserService {
//   createUser(@RequiredParam name: string, email: string, @RequiredParam age: number) {}
// }

// console.log(requiredParams);

// Understanding how decorators are executed
// The decorators execute during class definition, not whenever you instantiate the class or call its method.

// In the legacy system, the important execution order is:
// 1. Parameter decorators.
// 2. Method, accessor, and property decorators.
// 3. Class decorator.
function ClassLogger(target: Function) {
  console.log("Class decorator");
}

function MethodLogger(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  console.log("Method decorator:", propertyKey);
}

function PropertyLogger(target: any, propertyKey: string) {
  console.log("Property decorator:", propertyKey);
}

function ParameterLogger(target: any, propertyKey: string, parameterIndex: number) {
  console.log("Parameter decorator:", parameterIndex);
}

// @ClassLogger
// class UserService {
//   @PropertyLogger
//   name!: string;

//   @MethodLogger
//   getUser(@ParameterLogger id: string) {
//     return id;
//   }
// }

// Decorator factories with methods
// There are two stages:
// - LogMethod('Payment created'): creates the decorator.
// - The returned function: receives the method's information and modifies it.
// This pattern is fundamental to understanding NestJS decorators
// function LogMethod(message: string) {
//   return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
//     const originalMethod = descriptor.value;

//     descriptor.value = function (...args: any[]) {
//       console.log(message);

//       return originalMethod.apply(this, args);
//     };

//     return descriptor;
//   };
// }

// class PaymentService {
//   @LogMethod("Payment created")
//   createPayment() {
//     return { id: 1 };
//   }
// }
// const paymentService = new PaymentService();

// paymentService.createPayment();

// Asynchronous method decorators
function MeasureTime(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;

  descriptor.value = async function (...args: any[]) {
    const start = performance.now();

    try {
      return await originalMethod.apply(this, args);
    } finally {
      const end = performance.now();

      console.log(`${propertyKey} executed in ${(end - start).toFixed(2)}ms`);
    }
  };

  return descriptor;
}

class PaymentService {
  @MeasureTime
  async createPayment() {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return { id: 1, status: "success" };
  }
}

const paymentService = new PaymentService();

paymentService.createPayment();
