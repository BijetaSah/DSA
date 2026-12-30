"use strict";
console.log("-----Question 1-------");

// Write a function that takes an array and returns an object containing the frequency of each element.

function frequencyCounter(arr) {
  // it takes only array
  // 1- add a guard clause that ensure that the argument is array
  if (!Array.isArray(arr)) return false;

  // 2 - create counter
  const counter = {};
  for (const num of arr) {
    counter[num] = (counter[num] ?? 0) + 1;
  }
  return counter;
}
console.log(frequencyCounter([8, 8, 9]));
console.log(frequencyCounter([1, 2, 2, 3, 3, 3, 4]));

console.log("-----Question 2-------");
//Write a function that counts how many times each character appears in a string.

function charCount(str) {
  // adding guard that the argument is a string
  if (typeof str !== "string") return;

  // creating object
  const counter = {};

  // looping over the str and returning the count
  for (const char of str) {
    // initialising with 0 and adding 1
    counter[char] = (counter[char] ?? 0) + 1;
  }
  return counter;
}
console.log(charCount("hello"));

console.log("-----Question 3-------");
//Given an array, return the element that appears the most.
function mostFrequent(arr) {
  // adding guard that the arg is arr
  if (!Array.isArray(arr)) return;
  // checking if the input is not an empty arrray
  if (!arr.length) return null;

  // creating a counter
  const counter = {};
  // looping over the arg arr
  for (const num of arr) {
    //initialising with 0 and adding 1
    counter[num] = (counter[num] ?? 0) + 1;
  }
  //finding the hightest appeared value in obj
  const maxValue = Math.max(...Object.values(counter));

  const mostFrequentKey = Object.keys(counter).find(
    (el) => counter[el] === maxValue,
  );
  return mostFrequentKey;
}
console.log(mostFrequent([1, 2, 2, 3, 3, 3, 4]));

console.log("-----Question 4-------");

// Return all elements that appear more than once.
function findDuplicates(arr) {
  //  adding guard that the arg is arr
  if (!Array.isArray(arr)) return;

  // counting the values in obj
  const counter = {};
  for (const num of arr) {
    //initialising with 0 and adding 1
    counter[num] = (counter[num] ?? 0) + 1;
  }

  return Object.entries(counter)
    .filter(([key, value]) => value > 1)
    .map(([k]) => Number(k));
}
console.log(findDuplicates([1, 2, 3, 2, 4, 5, 3]));

console.log("-----INTERMEDIATE-------");

// Write a function that checks whether two strings contain the same characters with the same frequency.
console.log("-----Question 5-------");

function sameFrequency(str1, str2) {
  // checking if bothh the arguments are string
  if (typeof str1 !== "string" && typeof str2 !== "string") return false;
  // check if the length is same
  if (str1.length !== str2.length) return false;

  //creating the counter ovj for both string
  const counter1 = {};
  const counter2 = {};

  // counting the frequency of both string
  for (const char of str1) {
    counter1[char] = (counter1[char] ?? 0) + 1;
  }
  for (const char of str2) {
    counter2[char] = (counter2[char] ?? 0) + 1;
  }

  //comparing the occurance of the strings obj
  for (const key in counter1) {
    // console.log(counter1[key] === counter2[key]);
    if (counter1[key] !== counter2[key]) return false;
  }
  return true;
}
console.log(sameFrequency("aabbcc", "abcabc"));
console.log(sameFrequency("aabbc", "abbcc"));

console.log("-----Question 6-------");
// Write a function that checks whether two arrays contain the same elements with the same frequency, regardless of order.

function sameArray(arr1, arr2) {
  // check whether the arg are arr
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) return false;

  // checking the length of the arrays is equal
  if (arr1.length !== arr2.length) return false;

  // creating a counter obj to count the frequency
  const counter = {};
  for (const num of arr1) {
    counter[num] = (counter[num] ?? 0) + 1;
  }

  //checking the count in another arr
  for (const num of arr2) {
    if (!counter[num]) return false;
    counter[num]--;
  }
  return true;
}

console.log(sameArray([1, 2, 3, 2], [2, 1, 2, 3]));
console.log(sameArray([1, 2, 3], [1, 2, 2]));

console.log("-----Question 7-------");
// Write a function that checks whether two strings are anagrams.
function validAnagram(str1, str2) {
  //checkwhether the arg are srtings
  if (typeof str1 !== "string" || typeof str2 !== "string") return false;

  // if the length id not equal then return false
  if (str1.length !== str2.length) return false;

  //creting a counter var
  const counter = {};

  // looping over the str and initialising with 0 and adding 1
  for (const char of str1) {
    counter[char] = (counter[char] ?? 0) + 1;
  }

  for (const char of str2) {
    if (!counter[char]) return false;
    counter[char]--;
  }
  return true;
}

console.log(validAnagram("listen", "silent"));
console.log(validAnagram("hello", "world"));

console.log("-----Question 8-------");
/// Given a string, return the first character that appears only once.
function firstNonRepeating(str) {
  // check whether the arg is string
  if (typeof str !== "string") return false;

  // creating a counter to count the char appearance
  const counter = {};

  // looping over the str and initiliainf the count and adding one
  for (const char of str) {
    counter[char] = (counter[char] ?? 0) + 1;
  }
  //finding th nonrepeating key and value pair
  const nonRepeating = Object.entries(counter).find(
    ([key, value]) => value === 1,
  );
  //returing the non-repeating key
  return nonRepeating ? nonRepeating[0] : null;
}
console.log(firstNonRepeating("aabbcde"));
console.log(firstNonRepeating("aabb"));
console.log(firstNonRepeating("12a"));

console.log("-----CHALLENGING-------");
console.log("-----Question 9-------");

//Write a function that checks whether an array contains any duplicate values.
function hasDuplicates(arr) {
  //checking whether the arg is array
  if (!Array.isArray(arr)) return false;

  //creating a counter obj to count the frequency
  const counter = {};
  // looping over the arr to initilise and increase the count
  for (const num of arr) {
    counter[num] = (counter[num] ?? 0) + 1;
  }

  return Object.entries(counter).some(([key, value]) => value > 1);
}
console.log(hasDuplicates([1, 2, 3, 4, 2]));
console.log(hasDuplicates([1, 2, 3, 4]));

console.log("-----Question 10-------");

//Write a function that checks whether two positive integers contain the same digits with the same frequency.

function sameDigits(num1, num2) {
  // checking whether the args are positive
  if (num1 < 1 || num2 < 1) return false;

  // if lengths are not equal then the condition forquestion is not matched

  // number are not interable o converting it to an array
  const numArr1 = String(num1).split("");
  const numArr2 = String(num2).split("");
  if (numArr1.length !== numArr2.length) return false;

  // creating a counter to count the frequency and store the digits in key value pair
  const counter = {};

  //loopinf ver the number arr
  for (const n of numArr1) {
    counter[n] = (counter[n] ?? 0) + 1;
  }

  for (const n of numArr2) {
    if (!counter[n]) return false;
    counter[n]--;
  }
  return true;
}
console.log(sameDigits(182, 281));
console.log(sameDigits(34, 344));

console.log("-----Question 11-------");
//Find All Unique Elements

function uniqueElements(arr) {
  // check if the input is array
  if (!Array.isArray(arr)) return false;

  //ceating a counter to ount frequency
  const counter = {};

  // looping ove the array
  for (const num of arr) {
    counter[num] = (counter[num] ?? 0) + 1;
  }

  return Object.entries(counter)
    .filter(([key, value]) => value === 1)
    .map(([key]) => Number(key));
}
console.log(uniqueElements([1, 2, 2, 3, 4, 4, 5]));
