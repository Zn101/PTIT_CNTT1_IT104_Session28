let index = 1

const displayNumber = (callback, delay) => {
    setInterval(() => callback(index++), delay * 1000)
}

displayNumber((number) => console.log(`Số thứ tự: ${number}`), 1)