/*Koko loves to eat bananas. There are n piles of bananas, the ith pile has piles[i] bananas. The guards have gone and will come back in h hours.

Koko can decide her bananas-per-hour eating speed of k. Each hour, she chooses some pile of bananas and eats k bananas from that pile. If the pile has less than k bananas, she eats all of them instead and will not eat any more bananas during this hour.

Koko likes to eat slowly but still wants to finish eating all the bananas before the guards return.

Return the minimum integer k such that she can eat all the bananas within h hours.*/

function minEatingSpeed(piles, h) {
    let left = 1;
    let right = Math.max(...piles);

    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        let hoursNeeded = 0;

        for (const pile of piles) {
            hoursNeeded += Math.ceil(pile / mid);
        }

        if (hoursNeeded <= h) {
            right = mid; // Try a smaller speed
        } else {
            left = mid + 1; // Increase speed
        }
    }

    return left;
}

console.log(minEatingSpeed([3,6,7,11], 8)); // Output: 4
console.log(minEatingSpeed([30,11,23,4,20], 5)); // Output: 30
console.log(minEatingSpeed([30,11,23,4,20], 6)); // Output: 23