const delayedCallback = (ms, callback) => {
    setTimeout(() => callback(), ms)
}

delayedCallback(
    2000, () => console.log("Đã callback")
)