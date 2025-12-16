// ---------- PART 1: FUNCTIONS ----------

function sum(numbers) {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}

function average(numbers) {
  return sum(numbers) / numbers.length;
}

function longestString(strings) {
  let longest = "";
  for (const str of strings) {
    if (str.length > longest.length) longest = str;
  }
  return longest;
}

function stringsLongerThan(strings, length) {
  return strings.filter(str => str.length > length);
}

function printNumbers(n) {
  if (n === 0) return;
  printNumbers(n - 1);
  console.log(n);
}

// ---------- PART 2: ARRAY METHODS ----------

const peopleData = [
  { id: "42", name: "Bruce", occupation: "Knight", age: "41" },
  { id: "48", name: "Barry", occupation: "Runner", age: "25" },
  { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
  { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
  { id: "7", name: "Bilbo", occupation: "None", age: "111" }
];

// Sort by age
peopleData.sort((a, b) => Number(a.age) - Number(b.age));

// Filter age <= 50
const under50 = peopleData.filter(p => Number(p.age) <= 50);

// Map occupation â†’ job, age + 1
const mapped = peopleData.map(p => ({
  ...p,
  job: p.occupation,
  age: Number(p.age) + 1
}));

// Reduce to sum ages
const ageSum = mapped.reduce((sum, p) => sum + p.age, 0);
const ageAvg = ageSum / mapped.length;

console.log("Sorted:", peopleData);
console.log("Under 50:", under50);
console.log("Mapped:", mapped);
console.log("Average Age:", ageAvg);

// ---------- PART 3: OBJECT REFERENCE ----------

function incrementAge(obj) {
  if (!obj.age) obj.age = 0;
  obj.age++;
  obj.updated_at = new Date();
}

function incrementAgeCopy(obj) {
  const copy = { ...obj };
  if (!copy.age) copy.age = 0;
  copy.age++;
  copy.updated_at = new Date();
  return copy;
}

const person = { name: "Sam" };
incrementAge(person);
const newPerson = incrementAgeCopy(person);

console.log("Original:", person);
console.log("Copy:", newPerson);