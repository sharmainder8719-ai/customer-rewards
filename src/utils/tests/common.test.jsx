import {
  rewardPointsCalculation,
  currencyFormatter,
  usedPrice,
  getUniqueCustomerData,
  sortCustomerData,
} from "../common";

describe("rewardPointsCalculation", () => {
  test("should throw error for negative price", () => {
    expect(() =>
      rewardPointsCalculation(-100),
    ).toThrow("Invalid price value");
  });

  test("should throw error for NaN value", () => {
    expect(() =>
      rewardPointsCalculation(NaN),
    ).toThrow("Invalid price value");
  });

  test(
      "should throw error for string value",
      () => {
        expect(() =>
          rewardPointsCalculation(
            "100",
          ),
        ).toThrow(
          "Invalid price value",
        );
      },
    );

     test(
      "should throw error for undefined value",
      () => {
        expect(() =>
          rewardPointsCalculation(),
        ).toThrow(
          "Invalid price value",
        );
      },
    );

     test(
      "should throw error for null value",
      () => {
        expect(() =>
          rewardPointsCalculation(
            null,
          ),
        ).toThrow(
          "Invalid price value",
        );
      },
    );

    test(
      "should throw error for object value",
      () => {
        expect(() =>
          rewardPointsCalculation(
            {},
          ),
        ).toThrow(
          "Invalid price value",
        );
      },
    );

    test(
      "should throw error for array value",
      () => {
        expect(() =>
          rewardPointsCalculation(
            [],
          ),
        ).toThrow(
          "Invalid price value",
        );
      },
    );


  test("should return 0 when price is less than 50", () => {
    expect(
      rewardPointsCalculation(40),
    ).toBe(0);
  });

  test("should return correct reward points between 50 and 100", () => {
    expect(
      rewardPointsCalculation(70),
    ).toBe(20);
  });

  test("should return correct reward points greater than 100", () => {
    expect(
      rewardPointsCalculation(120),
    ).toBe(90);
  });

  test("should remove decimal values before calculation", () => {
    expect(
      rewardPointsCalculation(120.99),
    ).toBe(90);
  });

  test("should return 50 points for exactly 100", () => {
    expect(
      rewardPointsCalculation(100),
    ).toBe(50);
  });

  test("should return 0 points for exactly 50", () => {
    expect(
      rewardPointsCalculation(50),
    ).toBe(0);
  });
});

describe("currencyFormatter", () => {
  test("should format decimal number correctly", () => {
    expect(
      currencyFormatter.format(1234.56),
    ).toBe("1,234.56");
  });

  test("should format integer correctly", () => {
    expect(
      currencyFormatter.format(5000),
    ).toBe("5,000");
  });
});

describe("usedPrice", () => {
  test("should have type number", () => {
    expect(usedPrice.type).toBe("number");
  });

  test("should format value correctly", () => {
    expect(
      usedPrice.valueFormatter(1234.56),
    ).toBe("1,234.56");
  });

  test("should format integer correctly", () => {
    expect(
      usedPrice.valueFormatter(5000),
    ).toBe("5,000");
  });
});

describe("sortCustomerData", () => {
  const mockRecords = [
    { id: 3, name: "John", age: 30 },
    { id: 1, name: "Alex", age: 25 },
    { id: 2, name: "Sam", age: 35 },
  ];

  test("should sort numbers ascending", () => {
    const data = [5, 1, 10, 3];

    expect(
      sortCustomerData(data, "", "asc"),
    ).toEqual([1, 3, 5, 10]);
  });

  test("should sort numbers descending", () => {
    const data = [5, 1, 10, 3];

    expect(
      sortCustomerData(data, "", "desc"),
    ).toEqual([10, 5, 3, 1]);
  });

  test("should sort strings ascending", () => {
    const data = ["John", "alex", "Sam"];

    expect(
      sortCustomerData(data, "", "asc"),
    ).toEqual(["alex", "John", "Sam"]);
  });

  test("should sort strings descending", () => {
    const data = ["John", "alex", "Sam"];

    expect(
      sortCustomerData(data, "", "desc"),
    ).toEqual(["Sam", "John", "alex"]);
  });

  test("should sort object numbers ascending", () => {
    expect(
      sortCustomerData(
        mockRecords,
        "id",
        "asc",
      ),
    ).toEqual([
      { id: 1, name: "Alex", age: 25 },
      { id: 2, name: "Sam", age: 35 },
      { id: 3, name: "John", age: 30 },
    ]);
  });

  test("should sort object numbers descending", () => {
    expect(
      sortCustomerData(
        mockRecords,
        "id",
        "desc",
      ),
    ).toEqual([
      { id: 3, name: "John", age: 30 },
      { id: 2, name: "Sam", age: 35 },
      { id: 1, name: "Alex", age: 25 },
    ]);
  });

  test("should sort object strings ascending", () => {
    expect(
      sortCustomerData(
        mockRecords,
        "name",
        "asc",
      ),
    ).toEqual([
      { id: 1, name: "Alex", age: 25 },
      { id: 3, name: "John", age: 30 },
      { id: 2, name: "Sam", age: 35 },
    ]);
  });

  test("should sort object strings descending", () => {
    expect(
      sortCustomerData(
        mockRecords,
        "name",
        "desc",
      ),
    ).toEqual([
      { id: 2, name: "Sam", age: 35 },
      { id: 3, name: "John", age: 30 },
      { id: 1, name: "Alex", age: 25 },
    ]);
  });
});

describe("getUniqueCustomerData", () => {
  const mockData = [
    { customerId: 3 },
    { customerId: 1 },
    { customerId: 2 },
    { customerId: 1 },
    { customerId: 3 },
  ];

  test("should return unique sorted customer ids ascending", () => {
    expect(
      getUniqueCustomerData(
        mockData,
        "customerId",
        "asc",
      ),
    ).toEqual([1, 2, 3]);
  });

  test("should return unique sorted customer ids descending", () => {
    expect(
      getUniqueCustomerData(
        mockData,
        "customerId",
        "desc",
      ),
    ).toEqual([3, 2, 1]);
  });

  test("should handle missing keys", () => {
    const data = [
      { id: 1 },
      {},
      { id: 2 },
    ];

    expect(
      getUniqueCustomerData(
        data,
        "customerId",
        "asc",
      ),
    ).toEqual([undefined]);
  });
});