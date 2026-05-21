import React from "react";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import AllRewardsPoints from "./AllRewardsPoints";
import CustomerWisePoints from "./CustomerWisePoints";
import MonthlyRewardPoints from "./MonthlyRewardPoints";
import useCustomerData from "../hooks/useCustomerData";

function CustomerTabs() {
  const [value, setValue] = React.useState("1");
  const { customerRecords, customerIds, loading } = useCustomerData();

  /**
   * Handle values to change the tab.
   * @param {string} newValue - some number.
   */
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%", typography: "body1" }}>
      <TabContext value={value}>
        <Box
          sx={{ borderBottom: 1, borderColor: "divider", paddingLeft: "20px" }}
        >
          <TabList
            onChange={handleChange}
            aria-label="lab API tabs example"
            sx={{
              "& .MuiTabs-indicator": {
                backgroundColor: "dodgerblue", // Custom indicator color
              },
              "& .MuiTab-root.Mui-selected": {
                color: "black", // Custom active text color
              },
              "& .MuiTab-textColorPrimary": {
                color: "black",
              },
            }}
          >
            <Tab
              label="All Transactions"
              value="1"
              disableRipple
              sx={{ textTransform: "none", fontSize: "16px" }}
            />
            <Tab
              label="Total Rewards"
              value="2"
              disableRipple
              sx={{ textTransform: "none", fontSize: "16px" }}
            />
            <Tab
              label="Monthly Rewards"
              value="3"
              disableRipple
              sx={{ textTransform: "none", fontSize: "16px" }}
            />
          </TabList>
        </Box>
        <TabPanel value="1">
          <AllRewardsPoints 
          customerRecords={customerRecords}
          loading={loading}
          />
        </TabPanel>
        <TabPanel value="2">
          <CustomerWisePoints 
          customerRecords={customerRecords}
          customerIds={customerIds}
          loading={loading}         
          />
        </TabPanel>
        <TabPanel value="3">
          <MonthlyRewardPoints
          customerRecords={customerRecords}
          customerIds={customerIds}
          loading={loading}  
          />
        </TabPanel>
      </TabContext>
    </Box>
  );
}

export default CustomerTabs;
