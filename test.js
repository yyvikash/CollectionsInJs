const assert = require("node:assert");
const { describe, it } = require("node:test");
const c = require("./collections");

describe("Testing partitionBy...", () => {
  it("Group even and odd", () => {
    assert.deepStrictEqual(
      c.partitionBy([1, 3, 2, 4, 5], (n) => n % 2),
      [[1, 3], [2, 4], [5]],
    );
  });

  it("Empty array", () => {
    assert.deepStrictEqual(
      c.partitionBy([], (n) => n % 2),
      [],
    );
  });

  it("Group less than 6", () => {
    assert.deepStrictEqual(
      c.partitionBy([1, 3, 5, 2, 6, 4, 8], (n) => {
        return n < 6 ? 0 : 1;
      }),
      [[1, 3, 5, 2], [6], [4], [8]],
    );
  });
});

describe("Testing orderBy...", () => {
  it("Order by number desc", () => {
    assert.deepStrictEqual(
      c.orderBy([1, 3, 2, 4, 5], (n) => n, "desc"),
      [5, 4, 3, 2, 1],
    );
  });

  it("Empty array", () => {
    assert.deepStrictEqual(
      c.orderBy([], (n) => n % 2),
      [],
    );
  });

  it("Order by length desc", () => {
    assert.deepStrictEqual(
      c.orderBy(
        ["ant", "elephant", "cat", "Vikash"],
        (word) => word.length,
        "desc",
      ),
      ["elephant", "Vikash", "ant", "cat"],
    );
  });

  it("Order by alphabate asc", () => {
    assert.deepStrictEqual(
      c.orderBy(["ant", "elephant", "cat", "vikash"], (word) => word, "asc"),
      ["ant", "cat", "elephant", "vikash"],
    );
  });
});

describe(
  ("Testing difference...",
  () => {
    it("Case - 1", () => {
      assert.deepStrictEqual(c.difference([1, 3, 2, 4, 5], [2, 4]), [1, 3, 5]);
    });

    it("Case - 2", () => {
      assert.deepStrictEqual(
        c.difference([1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 2, 3]),
        [4, 5, 6, 7, 8, 9],
      );
    });

    it("First empty array", () => {
      assert.deepStrictEqual(c.difference([], [1, 2]), []);
    });

    it("Second empty array", () => {
      assert.deepStrictEqual(c.difference([1, 2], []), [1, 2]);
    });

    it("Same array", () => {
      assert.deepStrictEqual(c.difference([1, 2, 3, 4], [1, 2, 3, 4]), []);
    });
  }),
);

describe("Testing intersection...", () => {
  it("Case - 1", () => {
    assert.deepStrictEqual(c.intersection([1, 3, 2, 4, 5], [2, 4]), [2, 4]);
  });

  it("Case - 2", () => {
    assert.deepStrictEqual(
      c.intersection([1, 2, 3, 4, 5, 6, 7, 8, 9], [4, 5, 6, 7, 8, 9]),
      [4, 5, 6, 7, 8, 9],
    );
  });
  it("Case - 3", () => {
    assert.deepStrictEqual(c.intersection([3, 1, 3, 2], [2, 3, 4]), [3, 2]);
  });

  it("First empty array", () => {
    assert.deepStrictEqual(c.intersection([], [1, 2]), []);
  });

  it("Second empty array", () => {
    assert.deepStrictEqual(c.intersection([1, 2], []), []);
  });

  it("Same array", () => {
    assert.deepStrictEqual(
      c.intersection([1, 2, 3, 4], [1, 2, 3, 4]),
      [1, 2, 3, 4],
    );
  });
});

describe("Testing drop...", () => {
  it("Case - 1", () => {
    assert.deepStrictEqual(c.drop([1, 3, 2, 4, 5], 2), [2, 4, 5]);
  });

  it("Case - 2", () => {
    assert.deepStrictEqual(c.drop([1, 2, 3, 4, 5, 6, 7, 8, 9], 8), [9]);
  });

  it("Empty array", () => {
    assert.deepStrictEqual(c.drop([], 3), []);
  });

  it("Drop all", () => {
    assert.deepStrictEqual(c.drop([1, 2, 3, 4, 5, 6], [6]), []);
  });

  it("Drop zero", () => {
    assert.deepStrictEqual(c.drop([1, 2, 3, 4], 0), [1, 2, 3, 4]);
  });
});

describe("Testing take...", () => {
  it("Case - 1", () => {
    assert.deepStrictEqual(c.take([1, 3, 2, 4, 5], 2), [1, 3]);
  });

  it("Case - 2", () => {
    assert.deepStrictEqual(
      c.take([1, 2, 3, 4, 5, 6, 7, 8, 9], 8),
      [1, 2, 3, 4, 5, 6, 7, 8],
    );
  });

  it("Empty array", () => {
    assert.deepStrictEqual(c.take([1, 2], 3), [1, 2]);
  });

  it("Take all", () => {
    assert.deepStrictEqual(c.take([1, 2, 3, 4, 5, 6], 6), [1, 2, 3, 4, 5, 6]);
  });

  it("Take zero", () => {
    assert.deepStrictEqual(c.take([1, 2, 3, 4], 0), []);
  });
});

describe("Testing create an object...", () => {
  it("Case - 1", () => {
    assert.deepStrictEqual(
      c.pick({ name: "Asha", score: 0, team: "Blue" }, [
        "name",
        "score",
        "city",
      ]),
      { name: "Asha", score: 0 },
    );
  });

  it("Case - 2", () => {
    assert.deepStrictEqual(
      c.pick(
        { name: "Edward", occupation: "Journalist", Age: 31, country: "USA" },
        ["name", "surname", "occupation", "country", "city"],
      ),
      { name: "Edward", occupation: "Journalist", country: "USA" },
    );
  });
});

describe("Testing chunks...", () => {
  it("Case - 1", () => {
    assert.deepStrictEqual(c.chunk([1, 2, 3, 4, 5, 6, 7, 8, 9], 2), [
      [1, 2],
      [3, 4],
      [5, 6],
      [7, 8],
      [9],
    ]);
  });

  it("Case - 2", () => {
    assert.deepStrictEqual(c.chunk([10, 20, 30, 40, 50, 60, 70, 80, 90], 3), [
      [10, 20, 30],
      [40, 50, 60],
      [70, 80, 90],
    ]);
  });

  it("Case - 3", () => {
    assert.deepStrictEqual(c.chunk([], 3), []);
  });
});

describe("Testing compact...", () => {
  it("Case - 1", () => {
    assert.deepStrictEqual(
      c.compact([0, "0", false, 2, "", null, "hi", [], undefined, true]),
      ["0", 2, "hi", [], true],
    );
  });

  it("Case - 2", () => {
    assert.deepStrictEqual(c.compact([false, undefined, {}]), [{}]);
  });
});

describe("Testing takeWhile...", () => {
  it("Case - 1", () => {
    assert.deepStrictEqual(
      c.takeWhile([1, 2, 3, 4, 5, 6, 7, 8, 9], (n) => n < 7),
      [1, 2, 3, 4, 5, 6],
    );
  });

  it("Case - 2", () => {
    assert.deepStrictEqual(
      c.takeWhile(
        [20, 30, 40, 50, 60, 70, 80, 90],
        (n) => n % 3 === 0 || n % 4 === 0,
      ),
      [20, 30, 40],
    );
  });

  it("Case - 3", () => {
    assert.deepStrictEqual(
      c.takeWhile([1, -2, 3, -4, -5, 6], (n) => n ** 3 > 0),
      [1],
    );
  });
});

describe("Testing dropWhile...", () => {
  it("Case - 1", () => {
    assert.deepStrictEqual(
      c.dropWhile([1, 2, 3, 4, 5, 6, 7, 8, 9], (n) => n < 7),
      [7, 8, 9],
    );
  });

  it("Case - 2", () => {
    assert.deepStrictEqual(
      c.dropWhile(
        [20, 30, 40, 50, 60, 70, 80, 90],
        (n) => n % 3 === 0 || n % 4 === 0,
      ),
      [50, 60, 70, 80, 90],
    );
  });

  it("Case - 3", () => {
    assert.deepStrictEqual(
      c.dropWhile([1, -2, 3, -4, -5, 6], (n) => n ** 3 > 0),
      [-2, 3, -4, -5, 6],
    );
  });
});

describe("Testing distinct...", () => {
  it("Case - 1", () => {
    assert.deepStrictEqual(
      c.distinct([1, 2, 3, 3, 2, 1, 1, 4, 2, 5]),
      [1, 2, 3, 4, 5],
    );
  });

  it("Case - 2", () => {
    assert.deepStrictEqual(
      c.distinct(["Hi", "Hello", "Hi", "js", "raylib", "js", "world"]),
      ["Hi", "Hello", "js", "raylib", "world"],
    );
  });

  it("Case - 3", () => {
    assert.deepStrictEqual(c.distinct([1, 1, 1, 1, 1, 1]), [1]);
  });
});

describe("Testing dedupe...", () => {
  it("Case - 1", () => {
    assert.deepStrictEqual(
      c.dedupe([1, 2, 3, 3, 2, 1, 1, 4, 2, 5]),
      [1, 2, 3, 2, 1, 4, 2, 5],
    );
  });

  it("Case - 2", () => {
    assert.deepStrictEqual(
      c.dedupe(["Hi", "Hi", "Hi", "js", "raylib", "js", "world"]),
      ["Hi", "js", "raylib", "js", "world"],
    );
  });

  it("Case - 3", () => {
    assert.deepStrictEqual(c.dedupe([1, 1, 1, 2, 1, 1, 1]), [1, 2, 1]);
  });
});
