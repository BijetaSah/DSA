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
  console.log(counter);
  const duplicate = Object.entries(counter)
    .filter(([key, value]) => value > 1)
    .map(([k]) => Number(k));
  console.log(duplicate, "duplicate");
}
findDuplicates([1, 2, 3, 2, 4, 5, 3]);

console.log("-----INTERMEDIATE-------");

// Write a function that checks whether two strings contain the same characters with the same frequency.
console.log("-----Question 5-------");

function sameFrequency(str1, str2) {
  // checking if bothh the arguments are string
  if (!typeof str1 === "string" && !typeof str2 === "string") return false;
  // check if the length is same
  if (!str1.length === str2.length) return false;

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
  if (!Array.isArray(arr1) && Array.isArray(arr2)) return false;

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
