const maximumSubarray = (arr) => {
  let maximum = arr[0];
  let current = arr[0];

  for (let i = 1; i < arr.length; i++) {
    current = Math.max(arr[i] + current, arr[i]);
    maximum = Math.max(current, maximum);
  }

  return maximum;
};

console.log(maximumSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
