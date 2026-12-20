const permutations = function(array) {
    // 1. Stop condition
    if (array.length === 0) {
        return [[]];
    }

    // 2. Store all the answers here
    const results = [];

    // 3. Try choosing every number as the first number
    for (let i = 0; i < array.length; i++) {
        const chosen = array[i];

        // 4. Make a new array without the chosen number
        const remaining = array.slice(0, i).concat(array.slice(i + 1));

        // 5. Find all arrangements of the remaining numbers
        const smallerPermutations = permutations(remaining);

        // 6. Put the chosen number at the beginning of each arrangement
        for (const permutation of smallerPermutations) {
            results.push([chosen].concat(permutation));
        }
    }

    // 7. Return all the arrangements
    return results;
};
  
// Do not edit below this line
module.exports = permutations;
