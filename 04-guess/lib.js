function guess(num, func1, biggerCb, equalCb) {
  const random = Math.floor(Math.random() * 100);
  console.log(num, random);

  if (num < random) {
    func1();
    return;
  } else if (num > random) {
    biggerCb();
    return;
  }
  equalCb();
}
