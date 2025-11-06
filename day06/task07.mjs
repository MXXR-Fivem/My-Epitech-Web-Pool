export function objectsDeeplyEqual(cmp1, cmp2) {
    if (cmp1 === cmp2) {
        return true;
    }
    if (typeof(cmp1) !== "object" || cmp1 === null || typeof(cmp2) !== "object" || cmp2 === null) {
        return false;
    }
    const properties1 = Object.keys(cmp1)
    const properties2 = Object.keys(cmp2)
    if (properties1.length !== properties2.length) {
        return false;
    }
    for (let key of properties1) {
        if (!Object.prototype.hasOwnProperty.call(cmp2, key)) return false;
        if (!objectsDeeplyEqual(cmp1[key], cmp2[key])) return false;
    }
    return true;
}