function listSubsetsIncludingDup(set) {
    const subsets = [];
    set.sort((a, b) => a - b); // Sort the set to handle duplicates

    function generateSubsets(currentSubset, index) {
        subsets.push([...currentSubset]);

        for (let i = index; i < set.length; i++) {
            if (i > index && set[i] === set[i - 1]) continue; // Skip duplicates
            currentSubset.push(set[i]);
            generateSubsets(currentSubset, i + 1);
            currentSubset.pop();
        }
    }

    generateSubsets([], 0);
    return subsets;
}

console.log(listSubsetsIncludingDup([1, 2, 2]));
// Output: [ [], [ 1 ], [ 1, 2 ], [ 1, 2, 2 ], [ 2 ], [ 2, 2 ] ]