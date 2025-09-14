const myForEach = (arr, callback) => {
    for (let index = 0; index < arr.length; index++) callback(arr[index], index, arr)
}
const handleLog = (currentVal, index, arr) => console.log(`Vị trí: ${index} | Giá trị: ${currentVal} | Mảng: ${arr}`)

myForEach([1, 2, 3, 4, 5], handleLog)