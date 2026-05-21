import { ErrorBoundary as ReactErrorBoundary } from "react-error-boundary";
import { Button, Box, Typography } from "@mui/material";
import PropTypes from "prop-types";

const ErrorFallback = ({ error, resetErrorBoundary }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        gap: "10px",
        textAlign: "center",
      }}
    >
      <Typography variant="h5">Something went wrong</Typography>

      <Typography variant="body1">{error?.message}</Typography>

      <Button variant="contained" onClick={resetErrorBoundary}>
        Try Again
      </Button>
    </Box>
  );
};

const ErrorBoundary = ({ children }) => {
  return (
    <ReactErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {
        window.location.reload();
      }}
    >
      {children}
    </ReactErrorBoundary>
  );
};

// PropTypes for ErrorBoundary
ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ErrorBoundary;
