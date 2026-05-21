import {
  render,
  screen,
  fireEvent,
} from "@testing-library/react";

import CustomerTabs from "../CustomerTabs";
import useCustomerData from "../../hooks/useCustomerData";

vi.mock("../../hooks/useCustomerData");

vi.mock("../AllRewardsPoints", () => ({
  default: vi.fn(
    ({ customerRecords, loading }) => (
      <div data-testid="all-transactions">
        <p>All Transactions Component</p>
        <p>
          Records:
          {customerRecords?.length}
        </p>
        <p>
          Loading:
          {loading ? "true" : "false"}
        </p>
      </div>
    ),
  ),
}));

vi.mock(
  "../CustomerWisePoints",
  () => ({
    default: vi.fn(
      ({
        customerRecords,
        customerIds,
        loading,
      }) => (
        <div data-testid="total-rewards">
          <p>Total Rewards Component</p>

          <p>
            Records:
            {customerRecords?.length}
          </p>

          <p>
            CustomerIds:
            {customerIds?.length}
          </p>

          <p>
            Loading:
            {loading ? "true" : "false"}
          </p>
        </div>
      ),
    ),
  }),
);

vi.mock(
  "../MonthlyRewardPoints",
  () => ({
    default: vi.fn(
      ({
        customerRecords,
        customerIds,
        loading,
      }) => (
        <div data-testid="monthly-rewards">
          <p>Monthly Rewards Component</p>

          <p>
            Records:
            {customerRecords?.length}
          </p>

          <p>
            CustomerIds:
            {customerIds?.length}
          </p>

          <p>
            Loading:
            {loading ? "true" : "false"}
          </p>
        </div>
      ),
    ),
  }),
);

describe("CustomerTabs Component", () => {
  const mockCustomerRecords = [
    {
      customerId: 1,
      customerName: "John",
      rewardPoints: 90,
    },
    {
      customerId: 2,
      customerName: "Sam",
      rewardPoints: 20,
    },
  ];

  const mockCustomerIds = [1, 2];

  beforeEach(() => {
    vi.clearAllMocks();

    useCustomerData.mockReturnValue({
      customerRecords: mockCustomerRecords,
      customerIds: mockCustomerIds,
      loading: false,
    });
  });

  test("should render all tab labels", () => {
    render(<CustomerTabs />);

    expect(
      screen.getByRole("tab", {
        name: "All Transactions",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("tab", {
        name: "Total Rewards",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("tab", {
        name: "Monthly Rewards",
      }),
    ).toBeInTheDocument();
  });

  test("should render All Transactions tab by default", () => {
    render(<CustomerTabs />);

    expect(
      screen.getByTestId(
        "all-transactions",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "All Transactions Component",
      ),
    ).toBeInTheDocument();
  });

  test("should switch to Total Rewards tab", () => {
    render(<CustomerTabs />);

    fireEvent.click(
      screen.getByRole("tab", {
        name: "Total Rewards",
      }),
    );

    expect(
      screen.getByTestId(
        "total-rewards",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "Total Rewards Component",
      ),
    ).toBeInTheDocument();
  });

  test("should switch to Monthly Rewards tab", () => {
    render(<CustomerTabs />);

    fireEvent.click(
      screen.getByRole("tab", {
        name: "Monthly Rewards",
      }),
    );

    expect(
      screen.getByTestId(
        "monthly-rewards",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "Monthly Rewards Component",
      ),
    ).toBeInTheDocument();
  });

  test("should pass customerRecords prop to AllRewardsPoints", () => {
    render(<CustomerTabs />);

    expect(
      screen.getByText("Records:2"),
    ).toBeInTheDocument();
  });

  test("should pass loading prop correctly", () => {
    render(<CustomerTabs />);

    expect(
      screen.getByText(
        "Loading:false",
      ),
    ).toBeInTheDocument();
  });

  test("should pass customerIds prop to CustomerWisePoints", () => {
    render(<CustomerTabs />);

    fireEvent.click(
      screen.getByRole("tab", {
        name: "Total Rewards",
      }),
    );

    expect(
      screen.getByText(
        "CustomerIds:2",
      ),
    ).toBeInTheDocument();
  });

  test("should pass customerIds prop to MonthlyRewardPoints", () => {
    render(<CustomerTabs />);

    fireEvent.click(
      screen.getByRole("tab", {
        name: "Monthly Rewards",
      }),
    );

    expect(
      screen.getByText(
        "CustomerIds:2",
      ),
    ).toBeInTheDocument();
  });

  test("should render loading true correctly", () => {
    useCustomerData.mockReturnValue({
      customerRecords: [],
      customerIds: [],
      loading: true,
    });

    render(<CustomerTabs />);

    expect(
      screen.getByText(
        "Loading:true",
      ),
    ).toBeInTheDocument();
  });

  test("should have All Transactions selected by default", () => {
    render(<CustomerTabs />);

    expect(
      screen.getByRole("tab", {
        name: "All Transactions",
      }),
    ).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  test("should change selected tab on click", () => {
    render(<CustomerTabs />);

    const monthlyTab =
      screen.getByRole("tab", {
        name: "Monthly Rewards",
      });

    fireEvent.click(monthlyTab);

    expect(monthlyTab).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  test("should render tablist correctly", () => {
    render(<CustomerTabs />);

    expect(
      screen.getByRole("tablist"),
    ).toBeInTheDocument();
  });

  test("should render empty customer data correctly", () => {
    useCustomerData.mockReturnValue({
      customerRecords: [],
      customerIds: [],
      loading: false,
    });

    render(<CustomerTabs />);

    expect(
      screen.getByText("Records:0"),
    ).toBeInTheDocument();
  });
});