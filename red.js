const numbers = [1, 2, 3, 4, 10, 7];

const maximum = numbers.reduce((max, current) => {
    return current > max ? current : max;
});

console.log("Maximum Number:", maximum);