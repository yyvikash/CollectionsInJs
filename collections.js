const distinct = (items) => {
  return items.reduce((acc, element) => {
    return acc.includes(element) ? acc : [...acc, element];
  }, []);
};

const partitionBy = function (items, selectKey) {
  const partitions = [];
  let key = null;

  for (const element of items) {
    const currKey = selectKey(element);

    if (currKey === key) {
      partitions.at(-1).push(element);
    } else {
      key = currKey;
      partitions.push([element]);
    }
  }

  return partitions;
};

const orderBy = function (items, selectValue, direction) {
  const result = [];

  for (const element of items) {
    result.push({ pos: selectValue(element).toString(), element });
  }

  return result
    .sort((a, b) => {
      return direction === "asc" ?
          a.pos.localeCompare(b.pos)
        : b.pos.localeCompare(a.pos);
    })
    .map((element) => element.element);
};

const difference = function (items, excludedItems) {
  return distinct(items).filter((element) => !excludedItems.includes(element));
};

const intersection = function (firstItems, secondItems) {
  return distinct(firstItems).filter((element) =>
    secondItems.includes(element),
  );
};

const drop = function (items, count) {
  return items.slice(count);
};

const take = function (items, count) {
  return items.slice(0, count);
};

const pick = function (object, keys) {
  const commonKeys = intersection(Object.keys(object), keys);
  const obj = {};

  for (const key of commonKeys) {
    obj[key] = object[key];
  }

  return obj;
};

const chunk = function (items, size) {
  const chunks = [];

  for (let i = 0; i < Math.ceil(items.length / size); i++) {
    chunks.push(items.slice(size * i, size * (i + 1)));
  }

  return chunks;
};

const compact = function (items) {
  return items.filter((element) => element);
};

const takeWhile = function (items, predicate) {
  const result = [];

  for (const element of items) {
    if (!predicate(element)) break;
    result.push(element);
  }

  return result;
};

const dropWhile = function (items, predicate) {
  const result = items.toReversed();

  for (const element of items) {
    if (!predicate(element)) break;
    result.pop();
  }

  return result.toReversed();
};

const dedupe = function (items) {
  return items.reduce((acc, element) => {
    return element === acc.at(-1) ? acc : [...acc, element];
  }, []);
};

module.exports = {
  partitionBy,
  orderBy,
  difference,
  intersection,
  drop,
  take,
  pick,
  chunk,
  compact,
  takeWhile,
  dropWhile,
  distinct,
  dedupe,
};
