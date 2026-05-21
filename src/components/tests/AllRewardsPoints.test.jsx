import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react";

import AllRewardsPoints from "../AllRewardsPoints";

vi.mock("@mui/x-date-pickers/DatePicker", () => ({
  DatePicker: ({ label, onChange, disabled }) => (
    <input
      data-testid={label}
      aria-label={label}
      disabled={disabled}
      onChange={(e) =>
        onChange({
          $d: new Date(e.target.value),
        })
      }
    />
  ),
}));

vi.mock(
  "../../components/common/DisplayRecordsTable",
  () => ({
    default: vi.fn(
      ({
        rowsRecords,
        columnsRecords,
        loading,
      }) => (
        <div data-testid="display-table">
          <p>
            Rows:{rowsRecords?.length}
          </p>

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
              <div
                key={item.transactionId}
              >
                <p>
                  {item.customerName}
                </p>
              </div>
            ))
          ) : (
            <p>No Records Found</p>
          )}
        </div>
      ),
    ),
  }),
);

describe("AllRewardsPoints Component", () => {
  const mockRecords = [
    {
      transactionId: 1,
      customerName: "John",
      purchaseDate: "2025-01-10",
      productName: "Laptop",
      price: 120,
      rewardPoints: 90,
    },
    {
      transactionId: 2,
      customerName: "Sam",
      purchaseDate: "2025-02-15",
      productName: "Phone",
      price: 80,
      rewardPoints: 30,
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("should render heading correctly", () => {
    render(
      <AllRewardsPoints
        customerRecords={mockRecords}
        loading={false}
      />,
    );

    expect(
      screen.getByText(
        /All Transactions/i,
      ),
    ).toBeInTheDocument();
  });

  test("should render filter section", () => {
    render(
      <AllRewardsPoints
        customerRecords={mockRecords}
        loading={false}
      />,
    );

    expect(
      screen.getByText(/Filter By:/i),
    ).toBeInTheDocument();
  });

  test("should render start and end date pickers", () => {
    render(
      <AllRewardsPoints
        customerRecords={mockRecords}
        loading={false}
      />,
    );

    expect(
      screen.getByLabelText(
        /Start Date/i,
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(
        /End Date/i,
      ),
    ).toBeInTheDocument();
  });

  test("should disable end date initially", () => {
    render(
      <AllRewardsPoints
        customerRecords={mockRecords}
        loading={false}
      />,
    );

    expect(
      screen.getByLabelText(
        /End Date/i,
      ),
    ).toBeDisabled();
  });

  test("should render DisplayRecordsTable", () => {
    render(
      <AllRewardsPoints
        customerRecords={mockRecords}
        loading={false}
      />,
    );

    expect(
      screen.getByTestId(
        "display-table",
      ),
    ).toBeInTheDocument();
  });

  test("should render customer records initially", () => {
    render(
      <AllRewardsPoints
        customerRecords={mockRecords}
        loading={false}
      />,
    );

    expect(
      screen.getByText("John"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Sam"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Rows:2"),
    ).toBeInTheDocument();
  });

  test("should render empty rows when no records available", () => {
    render(
      <AllRewardsPoints
        customerRecords={[]}
        loading={false}
      />,
    );

    expect(
      screen.getByText("Rows:0"),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        /No Records Found/i,
      ),
    ).toBeInTheDocument();
  });

  test("should pass columns correctly", () => {
    render(
      <AllRewardsPoints
        customerRecords={mockRecords}
        loading={false}
      />,
    );

    expect(
      screen.getByText("Columns:6"),
    ).toBeInTheDocument();
  });

  test("should pass loading prop correctly", () => {
    render(
      <AllRewardsPoints
        customerRecords={mockRecords}
        loading={true}
      />,
    );

    expect(
      screen.getByText(
        "Loading:true",
      ),
    ).toBeInTheDocument();
  });

  test("should enable end date after selecting start date", async () => {
    render(
      <AllRewardsPoints
        customerRecords={mockRecords}
        loading={false}
      />,
    );

    const startDateInput =
      screen.getByLabelText(
        /Start Date/i,
      );

    fireEvent.change(startDateInput, {
      target: {
        value: "01/01/2025",
      },
    });

    await waitFor(() => {
      expect(
        screen.getByLabelText(
          /End Date/i,
        ),
      ).not.toBeDisabled();
    });
  });
  
  test("should render loading false correctly", () => {
    render(
      <AllRewardsPoints
        customerRecords={mockRecords}
        loading={false}
      />,
    );

    expect(
      screen.getByText(
        "Loading:false",
      ),
    ).toBeInTheDocument();
  });
});