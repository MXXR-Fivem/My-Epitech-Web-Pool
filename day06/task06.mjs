export function arrayFiltering(array, test) {
    let newArray = []
    if (!Array.isArray(array)) return [];
    array.forEach(element => {
        if (test(element)) newArray.push(element) 
    });
    return newArray;
}