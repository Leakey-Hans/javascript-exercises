const totalIntegers = function(dsa) {

    if (typeof dsa != 'object') {
        return undefined;
    }

    const values =  Object.values(dsa);
    let count = 0;

    for (const value of values) {
        if (Number.isInteger(value)) {
            count++
        } else if (typeof value === 'object' && value !== null) {
            count = count + (totalIntegers(value))
        }
    }
    return count
};
    
// Do not edit below this line
module.exports = totalIntegers;
