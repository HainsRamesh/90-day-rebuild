//Brute Force

const twoSumBruteForce = (arr, target) => {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) return [i, j];
    }
  }
};

console.log(twoSumBruteForce([5, 11, 2, 7], 9));

// Optimized
const twoSum = (arr, target) => {
  const mapList = new Map();

  for (let i = 0; i < arr.length; i++) {
    if (mapList.has(target - arr[i])) return [mapList.get(target - arr[i]), i];
    mapList.set(arr[i], i);
  }
};

console.log(twoSum([5, 11, 2, 7], 9));
