export default () => {
  const rand = Math.random()
  if (rand < 0.05) {
    return 1
  } else if (rand < 0.25) {
    return 2
  } else if (rand < 0.8) {
    return 3
  } else {
    return 4
  }
}
