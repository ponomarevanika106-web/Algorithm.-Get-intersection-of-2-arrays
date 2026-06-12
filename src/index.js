function getCommonElements(a, b) {
  const setA = new Set(a);
  const result = [];

  for (const x of new Set(b)) {
    if (setA.has(x)) result.push(x);
  }

  return result;
}

