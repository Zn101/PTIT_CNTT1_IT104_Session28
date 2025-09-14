const tasks = [
    {id: 1, timer: 1},
    {id: 2, timer: 1.5},
    {id: 3, timer: 2}
]

const callTask = (id, timer) => {
    return new Promise(resolve => setTimeout(() => {
        console.log(`Task ${id} được thực thi`)
        resolve()
    }, timer * 1000))
}

const renTask = async (tasks, callback) => {
    for (const task of tasks) await callback(task.id, task.timer)
    console.log("Hoàn thành")
}

renTask(tasks, callTask)