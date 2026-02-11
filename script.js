//  user object
const user = {
  Name: "Alex",
  age: 25,
  city: "New York"
};

//  object destructuring
const { Name, age, city } = user;

// Display values inside HTML elements
document.getElementById("name").textContent = "Name: " + Name;
document.getElementById("age").textContent = "Age: " + age;
document.getElementById("city").textContent = "City: " + city;