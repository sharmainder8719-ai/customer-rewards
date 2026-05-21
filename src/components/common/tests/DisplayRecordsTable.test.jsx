import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { vi } from "vitest";
import DisplayRecordsTable from "../DisplayRecordsTable";

// Mock Loader component
vi.mock("../components/Loader", () => ({
  default: () => <div data-testid="loader">Loading...</div>,
}));

// Mock DataGrid and related MUI components
vi.mock("@mui/x-data-grid", () => {
  const React = require("react");

  return {
    DataGrid: ({
      rows,
      columns,
      slots,
      getRowId,
      initialState,
      showToolbar,
    }) => (
      <div data-testid="data-grid">
        {showToolbar && slots?.toolbar && <slots.toolbar />}

        <div data-testid="sorting-model">
          {initialState?.sorting?.sortModel?.[0]?.field}-
          {initialState?.sorting?.sortModel?.[0]?.sort}
        </div>

        <div data-testid="rows-count">{rows.length}</div>

        {rows.map((row) => (
          <div
            key={getRowId(row)}
            data-testid={`row-${row.customerId}`}
          >
            {columns.map((col) => (
              <span key={col.field}>{row[col.field]}</span>
            ))}
          </div>
        ))}
      </div>
    ),

    Toolbar: ({ children }) => (
      <div data-testid="toolbar">{children}</div>
    ),

    ToolbarButton: ({ children, ...props }) => (
      <button {...props}>{children}</button>
    ),

    QuickFilter: ({ children }) => (
      <div data-testid="quick-filter">{children}</div>
    ),

    QuickFilterTrigger: ({ render }) =>
      render({}, { expanded: false }),

    QuickFilterControl: ({ render }) =>
      render(
        {
          slotProps: {},
        },
        {
          expanded: true,
          value: "search text",
        }
      ),

    QuickFilterClear: ({ children, ...props }) => (
      <button {...props}>{children}</button>
    ),
  };
});

// Mock Tooltip
vi.mock("@mui/material/Tooltip", () => ({
  default: ({ children }) => <div>{children}</div>,
}));

// Mock TextField
vi.mock("@mui/material/TextField", () => ({
  default: ({ placeholder, "aria-label": ariaLabel }) => (
    <input
      placeholder={placeholder}
      aria-label={ariaLabel}
      data-testid="search-input"
    />
  ),
}));

// Mock InputAdornment
vi.mock("@mui/material/InputAdornment", () => ({
  default: ({ children }) => <div>{children}</div>,
}));

// Mock icons
vi.mock("@mui/icons-material/Search", () => ({
  default: () => (
    <span data-testid="search-icon">SearchIcon</span>
  ),
}));

vi.mock("@mui/icons-material/Cancel", () => ({
  default: () => (
    <span data-testid="cancel-icon">CancelIcon</span>
  ),
}));

describe("DisplayRecordsTable Component", () => {
  const mockRows = [
    {
      customerId: 1,
      customerName: "John",
      rewardPoints: 120,
    },
    {
      customerId: 2,
      customerName: "Jane",
      rewardPoints: 250,
    },
  ];

  const mockColumns = [
    {
      field: "customerName",
      headerName: "Customer Name",
    },
    {
      field: "rewardPoints",
      headerName: "Reward Points",
    },
  ];

  test("renders DataGrid when loading is false", () => {
    render(
      <DisplayRecordsTable
        rowsRecords={mockRows}
        columnsRecords={mockColumns}
        loading={false}
      />
    );

    expect(screen.getByTestId("data-grid")).toBeInTheDocument();
  });

  test("renders all rows correctly", () => {
    render(
      <DisplayRecordsTable
        rowsRecords={mockRows}
        columnsRecords={mockColumns}
        loading={false}
      />
    );

    expect(screen.getByTestId("row-1")).toBeInTheDocument();
    expect(screen.getByTestId("row-2")).toBeInTheDocument();

    expect(screen.getByText("John")).toBeInTheDocument();
    expect(screen.getByText("Jane")).toBeInTheDocument();

    expect(screen.getByText("120")).toBeInTheDocument();
    expect(screen.getByText("250")).toBeInTheDocument();
  });

  test("renders correct rows count", () => {
    render(
      <DisplayRecordsTable
        rowsRecords={mockRows}
        columnsRecords={mockColumns}
        loading={false}
      />
    );

    expect(screen.getByTestId("rows-count")).toHaveTextContent("2");
  });

  test("renders toolbar", () => {
    render(
      <DisplayRecordsTable
        rowsRecords={mockRows}
        columnsRecords={mockColumns}
        loading={false}
      />
    );

    expect(screen.getByTestId("toolbar")).toBeInTheDocument();
  });

  test("renders quick filter", () => {
    render(
      <DisplayRecordsTable
        rowsRecords={mockRows}
        columnsRecords={mockColumns}
        loading={false}
      />
    );

    expect(screen.getByTestId("quick-filter")).toBeInTheDocument();
  });

  test("renders search input with placeholder", () => {
    render(
      <DisplayRecordsTable
        rowsRecords={mockRows}
        columnsRecords={mockColumns}
        loading={false}
      />
    );

    const searchInput = screen.getByPlaceholderText("Search...");

    expect(searchInput).toBeInTheDocument();
    expect(searchInput).toHaveAttribute("aria-label", "Search");
  });

  test("renders search icon", () => {
    render(
      <DisplayRecordsTable
        rowsRecords={mockRows}
        columnsRecords={mockColumns}
        loading={false}
      />
    );

    expect(screen.getAllByTestId("search-icon").length).toBeGreaterThan(0);
  });

  test("search input accepts typing", () => {
    render(
      <DisplayRecordsTable
        rowsRecords={mockRows}
        columnsRecords={mockColumns}
        loading={false}
      />
    );

    const input = screen.getByTestId("search-input");

    fireEvent.change(input, {
      target: { value: "John" },
    });

    expect(input.value).toBe("John");
  });

  test("renders correctly with empty rows", () => {
    render(
      <DisplayRecordsTable
        rowsRecords={[]}
        columnsRecords={mockColumns}
        loading={false}
      />
    );

    expect(screen.getByTestId("rows-count")).toHaveTextContent("0");
  });
});