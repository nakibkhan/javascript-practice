function checkPalindrome(arr) {
    for(let i = 0; i < arr.length / 2; i++) {
        if (arr[i] !== arr[arr.length - 1 - i]) {
            return false;
        }
    }
    return true;
}

console.log(checkPalindrome("racecar")); // Output: true
console.log(checkPalindrome("hello"));   // Output: false