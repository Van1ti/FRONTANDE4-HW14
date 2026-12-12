
const delayedPromise = (value, delay) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(value)
    }, delay)
  })
}

const promises = [
  delayedPromise("Max", 1000),
  delayedPromise("Bob", 2000),
  delayedPromise("Oleg", 1500),
  delayedPromise("Alex", 3000),
  delayedPromise("Vova", 500)
]

Promise.all(promises)
  .then(results => {
    console.log(results)
  })
  .catch(error => {
    console.log(error)
  })


const randomDelay = value => {
  const delay = Math.floor(Math.random() * 4000) + 1000

  return new Promise(resolve => {
    setTimeout(() => {
      resolve(value)
    }, delay)
  })
}

const delays = [
  randomDelay("Max"),
  randomDelay("Bob"),
  randomDelay("Oleg"),
  randomDelay("Alex"),
  randomDelay("Vova")
]

Promise.race(delays)
  .then(result => {
    console.log("Winner:", result)
  })
  .catch(error => {
    console.log(error)
  })
