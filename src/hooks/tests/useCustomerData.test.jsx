import { renderHook, waitFor } from "@testing-library/react";
import useCustomerData from "../useCustomerData";

import {
  rewardPointsCalculation,
  getUniqueCustomerData,
  sortCustomerData,
} from "../../utils/common";

import { useErrorBoundary } from "react-error-boundary";

vi.mock("../../utils/common", () => ({
  rewardPointsCalculation: vi.fn(),
  getUniqueCustomerData: vi.fn(),
  sortCustomerData: vi.fn(),
}));

vi.mock("react-error-boundary", () => ({
  useErrorBoundary: vi.fn(),
}));

describe("useCustomerData Hook", () => {
  const mockShowBoundary = vi.fn();

  const mockRecords = [
    {
      customerId: 1,
      customerName: "John",
      price: 120,
    },
    {
      customerId: 2,
      customerName: "Sam",
      price: 70,
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();

    global.fetch = vi.fn();

    useErrorBoundary.mockReturnValue({
      showBoundary: mockShowBoundary,
    });
  });

  test("should fetch customer data successfully", async () => {
    rewardPointsCalculation
      .mockReturnValueOnce(90)
      .mockReturnValueOnce(20);

    const sortedRecords = [
      {
        customerId: 1,
        customerName: "John",
        price: 120,
        rewardPoints: 90,
      },
      {
        customerId: 2,
        customerName: "Sam",
        price: 70,
        rewardPoints: 20,
      },
    ];

    sortCustomerData.mockReturnValue(
      sortedRecords,
    );

    getUniqueCustomerData.mockReturnValue([
      1, 2,
    ]);

    global.fetch.mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(
        mockRecords,
      ),
    });

    const { result } = renderHook(() =>
      useCustomerData(),
    );

    expect(result.current.loading).toBe(
      true,
    );

    await waitFor(() => {
      expect(
        result.current.loading,
      ).toBe(false);
    });

    expect(global.fetch).toHaveBeenCalledWith(
      "/data.json",
    );

    expect(
      rewardPointsCalculation,
    ).toHaveBeenCalledTimes(2);

    expect(
      sortCustomerData,
    ).toHaveBeenCalledWith(
      [
        {
          customerId: 1,
          customerName: "John",
          price: 120,
          rewardPoints: 90,
        },
        {
          customerId: 2,
          customerName: "Sam",
          price: 70,
          rewardPoints: 20,
        },
      ],
      "rewardPoints",
    );

    expect(
      getUniqueCustomerData,
    ).toHaveBeenCalledWith(
      mockRecords,
      "customerId",
      "asc",
    );

    expect(
      result.current.customerRecords,
    ).toEqual(sortedRecords);

    expect(
      result.current.customerIds,
    ).toEqual([1, 2]);

    expect(
      mockShowBoundary,
    ).not.toHaveBeenCalled();
  });

  test("should call showBoundary when response is not ok", async () => {
    const consoleSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    global.fetch.mockResolvedValue({
      ok: false,
    });

    const { result } = renderHook(() =>
      useCustomerData(),
    );

    await waitFor(() => {
      expect(
        result.current.loading,
      ).toBe(false);
    });

    expect(
      mockShowBoundary,
    ).toHaveBeenCalled();

    expect(consoleSpy).toHaveBeenCalled();

    expect(
      result.current.customerRecords,
    ).toEqual([]);

    expect(
      result.current.customerIds,
    ).toEqual([]);

    consoleSpy.mockRestore();
  });

  test("should call showBoundary on fetch rejection", async () => {
    const consoleSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const mockError = new Error(
      "Network Error",
    );

    global.fetch.mockRejectedValue(
      mockError,
    );

    const { result } = renderHook(() =>
      useCustomerData(),
    );

    await waitFor(() => {
      expect(
        result.current.loading,
      ).toBe(false);
    });

    expect(
      mockShowBoundary,
    ).toHaveBeenCalledWith(mockError);

    expect(consoleSpy).toHaveBeenCalledWith(
      "Network Error",
    );

    consoleSpy.mockRestore();
  });

  test("should set loading false after successful fetch", async () => {
    rewardPointsCalculation.mockReturnValue(
      50,
    );

    sortCustomerData.mockReturnValue([
      {
        customerId: 1,
        price: 100,
        rewardPoints: 50,
      },
    ]);

    getUniqueCustomerData.mockReturnValue([
      1,
    ]);

    global.fetch.mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue([
        {
          customerId: 1,
          price: 100,
        },
      ]),
    });

    const { result } = renderHook(() =>
      useCustomerData(),
    );

    await waitFor(() => {
      expect(
        result.current.loading,
      ).toBe(false);
    });

    expect(result.current.loading).toBe(
      false,
    );
  });

  test("should initialize with default values", () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue([]),
    });

    sortCustomerData.mockReturnValue([]);

    getUniqueCustomerData.mockReturnValue(
      [],
    );

    const { result } = renderHook(() =>
      useCustomerData(),
    );

    expect(
      result.current.customerRecords,
    ).toEqual([]);

    expect(
      result.current.customerIds,
    ).toEqual([]);

    expect(result.current.loading).toBe(
      true,
    );
  });

  test("should handle empty records list", async () => {
    sortCustomerData.mockReturnValue([]);

    getUniqueCustomerData.mockReturnValue(
      [],
    );

    global.fetch.mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue([]),
    });

    const { result } = renderHook(() =>
      useCustomerData(),
    );

    await waitFor(() => {
      expect(
        result.current.loading,
      ).toBe(false);
    });

    expect(
      result.current.customerRecords,
    ).toEqual([]);

    expect(
      result.current.customerIds,
    ).toEqual([]);
  });

  test("should call rewardPointsCalculation with correct price values", async () => {
    rewardPointsCalculation
      .mockReturnValueOnce(90)
      .mockReturnValueOnce(20);

    sortCustomerData.mockReturnValue([]);

    getUniqueCustomerData.mockReturnValue(
      [],
    );

    global.fetch.mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(
        mockRecords,
      ),
    });

    renderHook(() => useCustomerData());

    await waitFor(() => {
      expect(
        rewardPointsCalculation,
      ).toHaveBeenCalledTimes(2);
    });

    expect(
      rewardPointsCalculation,
    ).toHaveBeenNthCalledWith(1, 120);

    expect(
      rewardPointsCalculation,
    ).toHaveBeenNthCalledWith(2, 70);
  });
});