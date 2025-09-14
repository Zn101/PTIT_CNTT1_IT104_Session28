const processArray = (arr, callback) => {
    arr.forEach((num, index) => {
        setTimeout(() => callback(num), (index + 1) * 1000)
    })
}

processArray([1, 2, 3, 4, 5], (num) => console.log(`Phần tử: ${num}`))