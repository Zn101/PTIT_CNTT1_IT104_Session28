const myFilter = (arr, val, callback) => {
    const filtered = []
    arr.forEach(num => {
        if(callback(num, val)) filtered.push(num)
    })
    console.log(filtered)
}
const check = (num, val) => num === val

myFilter([1, 2, 2, 3, 4, 5, 6], 10, check)