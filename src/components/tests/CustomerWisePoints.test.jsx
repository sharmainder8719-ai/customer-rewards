import {
  render,
  screen,
  waitFor,
} from "@testing-library/react";

import CustomerWisePoints from "../CustomerWisePoints";

import { sortCustomerData } from "../../utils/common";

vi.mock("../../utils/common", () => ({
  sortCustomerData: vi.fn(),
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
              <div key={item.id}>
                <p>
                  {item.customerName}
                </p>

                <p>
                  {item.rewardPoints}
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

describe(
  "CustomerWisePoints Component",
  () => {
    const mockCustomerRecords = [
      {
        customerId: 1,
        customerName: "John",
        rewardPoints: 90,
      },
      {
        customerId: 1,
        customerName: "John",
        rewardPoints: 30,
      },
      {
        customerId: 2,
        customerName: "Sam",
        rewardPoints: 50,
      },
    ];

    const mockCustomerIds = [
      1, 2,
    ];

    const sortedCustomerData = [
      {
        id: 1,
        customerId: 1,
        customerName: "John",
        rewardPoints: 120,
      },
      {
        id: 2,
        customerId: 2,
        customerName: "Sam",
        rewardPoints: 50,
      },
    ];

    beforeEach(() => {
      vi.clearAllMocks();

      sortCustomerData.mockReturnValue(
        sortedCustomerData,
      );
    });

    test("should render heading correctly", () => {
      render(
        <CustomerWisePoints
          customerRecords={
            mockCustomerRecords
          }
          customerIds={mockCustomerIds}
          loading={false}
        />,
      );

      expect(
        screen.getByText(
          /Customer Reward Points/i,
        ),
      ).toBeInTheDocument();
    });

    test("should render DisplayRecordsTable", () => {
      render(
        <CustomerWisePoints
          customerRecords={
            mockCustomerRecords
          }
          customerIds={mockCustomerIds}
          loading={false}
        />,
      );

      expect(
        screen.getByTestId(
          "display-table",
        ),
      ).toBeInTheDocument();
    });

    test("should calculate and render customer wise reward points", async () => {
      render(
        <CustomerWisePoints
          customerRecords={
            mockCustomerRecords
          }
          customerIds={mockCustomerIds}
          loading={false}
        />,
      );

      await waitFor(() => {
        expect(
          screen.getByText("John"),
        ).toBeInTheDocument();
      });

      expect(
        screen.getByText("120"),
      ).toBeInTheDocument();

      expect(
        screen.getByText("Sam"),
      ).toBeInTheDocument();

      expect(
        screen.getByText("50"),
      ).toBeInTheDocument();
    });

    test("should call sortCustomerData correctly", async () => {
      render(
        <CustomerWisePoints
          customerRecords={
            mockCustomerRecords
          }
          customerIds={mockCustomerIds}
          loading={false}
        />,
      );

      await waitFor(() => {
        expect(
          sortCustomerData,
        ).toHaveBeenCalledWith(
          [
            {
              id: 1,
              customerId: 1,
              customerName: "John",
              rewardPoints: 120,
            },
            {
              id: 2,
              customerId: 2,
              customerName: "Sam",
              rewardPoints: 50,
            },
          ],
          "rewardPoints",
        );
      });
    });

    test("should pass loading prop correctly", () => {
      render(
        <CustomerWisePoints
          customerRecords={
            mockCustomerRecords
          }
          customerIds={mockCustomerIds}
          loading={true}
        />,
      );

      expect(
        screen.getByText(
          "Loading:true",
        ),
      ).toBeInTheDocument();
    });

    test("should render empty rows when no customer records available", async () => {
      sortCustomerData.mockReturnValue(
        [],
      );

      render(
        <CustomerWisePoints
          customerRecords={[]}
          customerIds={[]}
          loading={false}
        />,
      );

      await waitFor(() => {
        expect(
          screen.getByText(
            "Rows:0",
          ),
        ).toBeInTheDocument();
      });

      expect(
        screen.getByText(
          /No Records Found/i,
        ),
      ).toBeInTheDocument();
    });

    test("should pass correct columns to table", () => {
      render(
        <CustomerWisePoints
          customerRecords={
            mockCustomerRecords
          }
          customerIds={mockCustomerIds}
          loading={false}
        />,
      );

      expect(
        screen.getByText(
          "Columns:3",
        ),
      ).toBeInTheDocument();
    });

    test("should render rows correctly", async () => {
      render(
        <CustomerWisePoints
          customerRecords={
            mockCustomerRecords
          }
          customerIds={mockCustomerIds}
          loading={false}
        />,
      );

      await waitFor(() => {
        expect(
          screen.getByText(
            "Rows:2",
          ),
        ).toBeInTheDocument();
      });
    });

    test("should rerender when customerIds changes", async () => {
      const { rerender } = render(
        <CustomerWisePoints
          customerRecords={
            mockCustomerRecords
          }
          customerIds={[1]}
          loading={false}
        />,
      );

      rerender(
        <CustomerWisePoints
          customerRecords={
            mockCustomerRecords
          }
          customerIds={[
            1, 2,
          ]}
          loading={false}
        />,
      );

      await waitFor(() => {
        expect(
          sortCustomerData,
        ).toHaveBeenCalled();
      });
    });
  },
);