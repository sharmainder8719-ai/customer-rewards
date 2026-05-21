import { Typography } from "@mui/material";
import "./App.css";
import CustomerTabs from "./components/CustomerTabs.jsx";

function App() {
  return (
    <>
     <Typography className="app-title-color" variant="h5">Reward Points Application</Typography>
      <CustomerTabs />
    </>
  );
}

export default App;
