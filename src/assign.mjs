export default function (target, ...sources) {
  for (var source of sources) {
    for (var key in source) {
      if (key === '__proto__') continue
      target[key] = source[key]
    }
  }
  return target
}
