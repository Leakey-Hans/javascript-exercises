const contains = function(obj, searchValue) {
    let data = Object.values(obj);

    for (const value of data) {
        if (Object.is(value, searchValue)) {
            return true;
        } else if (typeof value === 'object' && value !== null) {
            if (contains(value, searchValue)) {
                return true;
            }
        }
    }
    return false
};
    
// Do not edit below this line
module.exports = contains;

// if (value === searchValue)