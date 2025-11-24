// 1. Template Literals + Expressions
{
  console.log(`5 + 7 = ${5 + 7}`);

  const multiLine = `This is line 1
This is line 2
This is line 3`;
  console.log(multiLine);

  const firstName = "John";
  const lastName = "Doe";
  console.log(`Full Name: ${firstName} ${lastName}`);
}

// 2. Arrow Functions & this
{
  const square = n => n * n;
  console.log(square(5));

  const objArrow = {
    value: 50,
    test: () => console.log(this.value)
  };
  objArrow.test();

  const objNormal = {
    value: 50,
    test: function () {
      console.log(this.value);
    }
  };
  objNormal.test();
}

// 3. Rest, Spread & Copying Objects
{
  const product = { name: "Pen", price: 10 };
  const productCopy = { ...product };
  console.log(productCopy);

  const objA = { x: 1 };
  const objB = { y: 2 };
  const mergedAB = { ...objA, ...objB };
  console.log(mergedAB);

  const maxValue = (...nums) => nums.reduce((max, curr) => (curr > max ? curr : max), nums[0]);
  console.log(maxValue(1, 5, 2, 9, 3));
}

// 4. Destructuring & Optional Chaining
{
  const arr = [10, 20, 30];
  const [a, b] = arr;
  console.log(a, b);

  const laptop = { brand: "Dell", ram: "8GB" };
  const { brand } = laptop;
  console.log(brand);

  const info = {};
  const safeAccess = info?.user?.name;
  console.log(safeAccess);
}

// 5. Scoping (let/var/const)
{
  for (var i = 0; i < 3; i++) {}
  console.log(i);

  for (let j = 0; j < 3; j++) {}
  const PI = 3.14;
}

// 6. Ternary Operator – Practice
{
  const kmph = 70;
  let speed = kmph > 60 ? "Fast" : "Normal";
  console.log(speed);

  const age = 17;
  const personType = age >= 18 ? "Adult" : "Minor";
  console.log(personType);

  const num = -5;
  const sign =
    num > 0 ? "Positive" :
    num === 0 ? "Zero" :
    "Negative";
  console.log(sign);
}

// 7. Spread, Rest & Arrays
{
  const nums = [1, 2, 3];
  const numsWithMore = [...nums, 4, 5];
  console.log(numsWithMore);

  const arrX = ["x", "y"];
  const arrY = ["z"];
  const combinedXY = [...arrX, ...arrY];
  console.log(combinedXY);

  const printNames = (...names) => names;
  console.log(printNames("A", "B", "C"));
}

// 8. Object Destructuring & Shorthand
{
  const userObj = { id: 101, status: "active" };
  const { id, status } = userObj;
  console.log(id, status);

  const id2 = 101;
  const role = "admin";
  const userShort = {
    id: id2,
    role: role
  };
  console.log(userShort);

  const language = "JavaScript";
  const level = "Beginner";
  const course = {
    language,
    level,
    describe() {
      console.log(`Course: ${this.language}, Level: ${this.level}`);
    }
  };
  course.describe();
}

// 9. Template Literals (More Practice)
{
  const today = new Date().toDateString();
  console.log(`Today's date is ${today}`);

  const nameScore = "Alex";
  const score = 85;
  console.log(`Hello ${nameScore}, your score is ${score}/100`);
}

// 10. Arrow Function Shorthands
{
  const add = (x, y) => x + y;
  console.log(add(3, 4));

  const isAdult = age => age >= 18;
  console.log(isAdult(20));

  const double = n => n * 2;
  console.log(double(6));
}

// 11. Spread Operator (Arrays & Objects)
{
  const originalArr = [1, 2, 3];
  const clonedArr = [...originalArr];
  console.log(clonedArr);

  const baseArr = [1, 2, 3];
  const withHundred = [100, ...baseArr];
  console.log(withHundred);

  const obj1 = { a: 1, b: 2 };
  const obj2 = { b: 3, c: 4 };
  const mergedObj = { ...obj1, ...obj2 };
  console.log(mergedObj);
}

// 12. Optional Chaining (More Practice)
{
  const user = {
    name: "Alex",
    address: {
      city: "Bangalore"
    }
  };
  console.log(user?.address?.city);

  console.log(user?.job?.title);

  const settings = {};
  console.log(settings.profile?.theme?.color);
}
