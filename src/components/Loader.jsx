import Stack from "@mui/material/Stack";
import CircularProgress from "@mui/material/CircularProgress";

function Loader() {
  return (
    <Stack sx={{ color: "green.500" }} spacing={2} direction="row">
      <CircularProgress className={"center-screen"} aria-label="Loading…" />
    </Stack>
  );
}

export default Loader;
