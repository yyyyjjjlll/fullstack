self.onmessage = (event) => {
    console.log(event)
    const data = event.data
    let sum = 0
    // for(let i = 0; i < 1000000000; i++){
    //     sum += i
    //     data.number = sum
    // }
    data.name = '李四'
    data.number = 12
    data.info.age = 18
    // console.log(sum)
    self.postMessage(data)
}
