function largestNumber(arr) {
    if (arr.length === 0) return 0;
    let swappedarr = arr.slice();
    let result = parseInt(arr.join(''));

    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            [swappedarr[i], swappedarr[j]] = [swappedarr[j], swappedarr[i]];
            if (parseInt(swappedarr.join('')) > result) {
                result = parseInt(swappedarr.join(''));
            } else {
                [swappedarr[i], swappedarr[j]] = [swappedarr[j], swappedarr[i]];
            }
        }
    }

    return result;
}

console.log(largestNumber([111111121, 11111112])); // Output: 11111112111111112

//Given a list of non-negative integers nums, arrange them such that they form the largest number and return it.

//Since the result may be very large, so you need to return a string instead of an integer.
//Example 1:
//Input: nums = [10,2]
//Output: "210"
//Example 2:

//Input: nums = [3,30,34,5,9]
//Output: "9534330"

//Constraints:
//1 <= nums.length <= 100
//0 <= nums[i] <= 10^9  
function largestNumber(arr) {
    if (arr.length === 0) return "0";
    
    arr.sort((a, b) => {
        const order1 = '' + a + b;
        const order2 = '' + b + a;
        return order2.localeCompare(order1);
    });
    if (arr[0] === 0) return "0"; // Handle case where all numbers are zero
    return arr.join('');
}

console.log(largestNumber([3, 30, 34, 5, 9])); // Output: "9534330"