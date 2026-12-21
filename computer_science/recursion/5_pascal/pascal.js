const pascal = function(n) {
    // Base case: the first row is always [1]
    if (n === 1) {
        return [1];
    }

    // Get the previous row
    const previousRow = pascal(n - 1);

    // Create an empty array for the new row
    const newRow = [1];

    // Add neighboring numbers from the previous row
    for (let i = 0; i < previousRow.length - 1; i++) {
        newRow.push(previousRow[i] + previousRow[i + 1]);
    }

    // The last number is always 1
    newRow.push(1);

    return newRow;
}

module.exports = pascal;

// Do not edit below this line
module.exports = pascal;
