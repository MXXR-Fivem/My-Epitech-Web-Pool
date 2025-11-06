export function fizzBuzz(num) {
    let content = ""
    if (typeof(num) !== "number") return null;
    for (let i = 1; i <= num; i++) {
        if (i % 3 == 0) content += "Fizz" 
        if (i % 5 == 0) content += "Buzz"
        if (i % 3 !== 0 && i % 5 !== 0) content += `${i}`
        content += i == num ? "" : ", "
        process.stdout.write(content)
        content = ""
    }
}