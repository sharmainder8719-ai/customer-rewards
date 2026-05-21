import React from "react";
import {
  render,
  screen,
  fireEvent,
} from "@testing-library/react";

import ErrorBoundary from "../ErrorBoundary";

const ThrowError = ({ message = "Test Error" }) => {
  throw new Error(message);
};

describe("ErrorBoundary Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("should render children correctly when no error occurs", () => {
    render(
      <ErrorBoundary>
        <div data-testid="child-component">
          Child Component
        </div>
      </ErrorBoundary>,
    );

    expect(
      screen.getByTestId("child-component"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Child Component"),
    ).toBeInTheDocument();
  });

  test("should render fallback UI when error occurs", () => {
    const consoleSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>,
    );

    expect(
      screen.getByText("Something went wrong"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Test Error"),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: /try again/i,
      }),
    ).toBeInTheDocument();

    consoleSpy.mockRestore();
  });

  test("should render custom error message", () => {
    const consoleSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <ThrowError message="Custom Error Message" />
      </ErrorBoundary>,
    );

    expect(
      screen.getByText("Custom Error Message"),
    ).toBeInTheDocument();

    consoleSpy.mockRestore();
  });

  test("should call window.location.reload on clicking Try Again button", () => {
    const consoleSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const reloadMock = vi.fn();

    Object.defineProperty(window, "location", {
      writable: true,
      value: {
        reload: reloadMock,
      },
    });

    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: /try again/i,
      }),
    );

    expect(reloadMock).toHaveBeenCalled();

    consoleSpy.mockRestore();
  });

  test("should render only fallback UI after error", () => {
    const consoleSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>,
    );

    expect(
      screen.queryByTestId("child-component"),
    ).not.toBeInTheDocument();

    expect(
      screen.getByText("Something went wrong"),
    ).toBeInTheDocument();

    consoleSpy.mockRestore();
  });

  test("should render Try Again button", () => {
    const consoleSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>,
    );

    expect(
      screen.getByRole("button", {
        name: /try again/i,
      }),
    ).toBeEnabled();

    consoleSpy.mockRestore();
  });

  test("should match snapshot when error occurs", () => {
    const consoleSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const { container } = render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>,
    );

    expect(container).toMatchSnapshot();

    consoleSpy.mockRestore();
  });
});