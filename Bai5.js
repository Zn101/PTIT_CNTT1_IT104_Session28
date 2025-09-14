const checkCondition = (check, callback) => {
    setInterval(() => callback(check), 1000)
}

checkCondition(true, (check) => {
    console.log('Điều kiện trả về: ', check)
    console.log('')
})