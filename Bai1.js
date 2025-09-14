const calculate = (a, b, callback) => {
    callback(a + b)
}

calculate(5, 7, (callback) => {
    console.log('Kết quả: ', callback)
})