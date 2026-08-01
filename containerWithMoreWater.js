//Brute Force
const containerWithMoreWaterBruteForce = (arr) => {
  let largestArea = 0;
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (Math.min(arr[i], arr[j]) * (i + 1) > largestArea) {
        largestArea = Math.min(arr[i], arr[j]) * (j - 1);
      }
    }
  }
  return largestArea;
};

console.log(containerWithMoreWaterBruteForce([1, 8, 6, 2, 5, 4, 8, 3, 7]));

//Optimized
const containerWithMoreWater = (arr) => {
  let left = 0;
  let right = arr.length - 1;
  let largestArea = 0;

  while (left < right) {
    const area = Math.min(arr[left], arr[right]) * (right - left);
    if (area > largestArea) {
      largestArea = area;
    }

    if (arr[left] < arr[right]) {
      left++;
    } else {
      right--;
    }
  }

  return largestArea;
};

console.log(containerWithMoreWater([1, 8, 6, 2, 5, 4, 8, 3, 7]));
