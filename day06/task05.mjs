export function range(start, end, step=1) {
    let array = []
    if (typeof(start) != "number" | typeof(end) != "number" | typeof(step) != "number") return [];
    for (let i = start; (start<end) ? i <= end : i >= end; i+= step) {
        array.push(i)
    }
    return array;
}