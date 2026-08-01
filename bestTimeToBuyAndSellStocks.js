const bestTimeToBuyAndSellStocks = (arr) => {
  let cheapest = Infinity;
  let best = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < cheapest) cheapest = arr[i];
    else if (arr[i] - cheapest > best) best = arr[i] - cheapest;
  }

  return best;
};

console.log(bestTimeToBuyAndSellStocks([2, 10, 1, 3]));
