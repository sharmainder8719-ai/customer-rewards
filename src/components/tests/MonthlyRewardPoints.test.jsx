import { render, screen, fireEvent, waitFor } from "@testing-library/react";

import MonthlyRewardPoints from "../MonthlyRewardPoints";

import { getUniqueCustomerData, sortCustomerData } from "../../utils/common";

vi.mock("../../utils/common", () => ({
  getUniqueCustomerData: vi.fn(),
  sortCustomerData: vi.fn(),
}));

vi.mock("../../components/common/DisplayRecordsTable", () => ({
  default: vi.fn(({ rowsRecords, columnsRecords, loading }) => (
    <div data-testid="display-table">
      <p>Rows:{rowsRecords?.length}</p>

      <p>
        Columns:
        {columnsRecords?.length}
      </p>

      <p>
        Loading:
        {loading ? "true" : "false"}
      </p>

      {rowsRecords?.length > 0 ? (
        rowsRecords.map((item) => (
          <div key={`${item.customerId}-${item.monthName}-${item.year}`}>
            <p>{item.customerName}</p>

            <p>{item.monthName}</p>

            <p>{item.monthlyRewardPoints}</p>
          </div>
        ))
      ) : (
        <p>No Records Found</p>
      )}
    </div>
  )),
}));

describe("MonthlyRewardPoints Component", () => {
  const mockCustomerRecords = [
    {
      customerId: 1,
      customerName: "John",
      monthName: "January",
      year: 2025,
      rewardPoints: 90,
      purchaseDate: "2025-01-10",
    },
    {
      customerId: 1,
      customerName: "John",
      monthName: "January",
      year: 2025,
      rewardPoints: 30,
      purchaseDate: "2025-01-15",
    },
    {
      customerId: 2,
      customerName: "Sam",
      monthName: "February",
      year: 2025,
      rewardPoints: 50,
      purchaseDate: "2025-02-15",
    },
  ];

  const mockCustomerIds = [1, 2];

  beforeEach(() => {
    vi.clearAllMocks();

    getUniqueCustomerData.mockReturnValue([2025]);

    sortCustomerData.mockImplementation((data) => data);
  });

  test("should render heading correctly", () => {
    render(
      <MonthlyRewardPoints
        customerRecords={mockCustomerRecords}
        customerIds={mockCustomerIds}
        loading={false}
      />,
    );

    expect(screen.getByText(/Monthly Reward Points/i)).toBeInTheDocument();
  });

  test("should render filter section", () => {
    render(
      <MonthlyRewardPoints
        customerRecords={mockCustomerRecords}
        customerIds={mockCustomerIds}
        loading={false}
      />,
    );

    expect(screen.getByText(/Filter By:/i)).toBeInTheDocument();
  });

  test("should render year dropdown", () => {
    render(
      <MonthlyRewardPoints
        customerRecords={mockCustomerRecords}
        customerIds={mockCustomerIds}
        loading={false}
      />,
    );

    expect(screen.getByLabelText(/Year/i)).toBeInTheDocument();
  });

  test("should render DisplayRecordsTable", () => {
    render(
      <MonthlyRewardPoints
        customerRecords={mockCustomerRecords}
        customerIds={mockCustomerIds}
        loading={false}
      />,
    );

    expect(screen.getByTestId("display-table")).toBeInTheDocument();
  });

  test("should render monthly customer records", async () => {
    render(
      <MonthlyRewardPoints
        customerRecords={mockCustomerRecords}
        customerIds={mockCustomerIds}
        loading={false}
      />,
    );

    await waitFor(() => {
      expect(screen.getByText("John")).toBeInTheDocument();
    });

    expect(screen.getByText("January")).toBeInTheDocument();

    expect(screen.getByText("120")).toBeInTheDocument();

    expect(screen.getByText("Sam")).toBeInTheDocument();

    expect(screen.getByText("February")).toBeInTheDocument();

    expect(screen.getByText("50")).toBeInTheDocument();
  });

  test("should render empty rows when no records available", async () => {
    getUniqueCustomerData.mockReturnValue([]);

    render(
      <MonthlyRewardPoints
        customerRecords={[]}
        customerIds={[]}
        loading={false}
      />,
    );

    await waitFor(() => {
      expect(screen.getByText("Rows:0")).toBeInTheDocument();
    });

    expect(screen.getByText(/No Records Found/i)).toBeInTheDocument();
  });

  test("should pass loading prop correctly", () => {
    render(
      <MonthlyRewardPoints
        customerRecords={mockCustomerRecords}
        customerIds={mockCustomerIds}
        loading={true}
      />,
    );

    expect(screen.getByText("Loading:true")).toBeInTheDocument();
  });

  test("should render rows correctly", async () => {
    render(
      <MonthlyRewardPoints
        customerRecords={mockCustomerRecords}
        customerIds={mockCustomerIds}
        loading={false}
      />,
    );

    await waitFor(() => {
      expect(screen.getByText(/Rows:/i)).toBeInTheDocument();
    });
  });

  test("should render year options in dropdown", async () => {
    render(
      <MonthlyRewardPoints
        customerRecords={mockCustomerRecords}
        customerIds={mockCustomerIds}
        loading={false}
      />,
    );
    const select = screen.getByRole("combobox");
    fireEvent.mouseDown(select);
    await waitFor(() => {
      expect(screen.getAllByText("All")[0]).toBeInTheDocument();
    });
    expect(screen.getByText("2025")).toBeInTheDocument();
  });
  test("should change year filter", async () => {
    render(
      <MonthlyRewardPoints
        customerRecords={mockCustomerRecords}
        customerIds={mockCustomerIds}
        loading={false}
      />,
    );

    const select = screen.getByRole("combobox");

    fireEvent.mouseDown(select);

    const option = await screen.findByText("2025");

    fireEvent.click(option);

    await waitFor(() => {
      expect(screen.getByTestId("display-table")).toBeInTheDocument();
    });
  });

  test("should call getUniqueCustomerData correctly", () => {
    render(
      <MonthlyRewardPoints
        customerRecords={mockCustomerRecords}
        customerIds={mockCustomerIds}
        loading={false}
      />,
    );

    expect(getUniqueCustomerData).toHaveBeenCalledWith(
      mockCustomerRecords,
      "year",
    );
  });

  test("should call sortCustomerData", async () => {
    render(
      <MonthlyRewardPoints
        customerRecords={mockCustomerRecords}
        customerIds={mockCustomerIds}
        loading={false}
      />,
    );

    await waitFor(() => {
      expect(sortCustomerData).toHaveBeenCalled();
    });
  });
});
