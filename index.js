let bonusBalance = 500;
let purchasesThisMonth = 2;
let basePercent = 10;
let increasedPercent = 20;
let frequentPurchaseBonus = 5;
let finalPercent;

if (bonusBalance > 5000) {
  finalPercent = increasedPercent;
} else {
  finalPercent = basePercent;
}

let isFrequentBuyer = purchasesThisMonth > 1;

if (isFrequentBuyer) {
  finalPercent = finalPercent + frequentPurchaseBonus;
}

console.log('Процент от покупки: ' + finalPercent + '%');
