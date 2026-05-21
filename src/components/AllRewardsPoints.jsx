import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import DisplayRecordsTable from "./common/DisplayRecordsTable";
import { usedPrice } from "../utils/common";
import moment from "moment";
import PropTypes from "prop-types";

const currentYear = moment();

const AllRewardsPoints = ({ customerRecords, loading }) => {
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // handle useEffect
  useEffect(() => {
    if (startDate !== null && endDate !== null) {
      filterRecordsByDate(startDate, endDate);
    }
  }, [startDate, endDate]);

  /**
   * Set the startDate and endDate in a state variable to handle datewise filters.
   * @param {Object} value - has date parameters.
   * @param {string} label - start_date and end_date label.
   */
  const handleChange = (value, label) => {
      const formatDate =  value ? moment(value) : value;
      if (label === "start_date") {
        setStartDate(formatDate);
      } else {
        setEndDate(formatDate);
      }
  };

  /**
   * Filter the data with valid start and end date.
   * @param {string} start_date - start date.
   * @param {string} end_date - end date.
   */
  const filterRecordsByDate = (start_date, end_date) => {
    const firstDate = moment(start_date);
    const lastDate = moment(end_date);
    // Filter the array
    const filteredList = [...customerRecords].filter((item) => {
      const itemDate = moment(item?.purchaseDate);
      // Check if itemDate is within range (inclusive)
      return itemDate >= firstDate && itemDate <= lastDate;
    });
    setFilteredRecords(filteredList);
  };

  const columnsData = [
    { field: "transactionId", headerName: "Transaction Id", flex: 1 },
    { field: "customerName", headerName: "Customer Name", flex: 1 },
    {
      field: "purchaseDate",
      headerName: "Purchase On",
      flex: 1,
      valueFormatter: (value) => {
        let data = moment(value).format("MMM Do, YYYY");
        return data;
      },
    },
    { field: "productName", headerName: "Product Name", flex: 1 },
    { field: "price", headerName: "Price (in $)", flex: 1, ...usedPrice },
    {
      field: "rewardPoints",
      headerName: "Reward Points",
      flex: 1,
      sort: "desc",
    },
  ];

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "right",
          gap: "10px",
          alignItems: "center",
          marginBottom: "5px",
        }}
      >
        <Typography className="table-heading-top">Filter By:</Typography>
        <LocalizationProvider dateAdapter={AdapterMoment}>
          <DatePicker
            label="Start Date"
            value={startDate}
            maxDate={endDate || currentYear}
            views={["year", "month", "day"]}
            yearsOrder="desc"
            onChange={(newValue) => {
              handleChange(newValue, "start_date");
            }}
            sx={{ background: "#ffffff" }}
            slotProps={{
              actionBar: {
                actions: ["clear"],
              },
            }}
          />
          <DatePicker
            label="End Date"
            views={["year", "month", "day"]}
            value={endDate}
            maxDate={currentYear}
            minDate={startDate}
            yearsOrder="desc"
            disabled={!startDate}
            onChange={(newValue) => {
              handleChange(newValue, "end_date");
            }}
            sx={{ background: "#ffffff" }}
            slotProps={{
              actionBar: {
                actions: ["clear"],
              },
            }}
          />
        </LocalizationProvider>
      </Box>
      <Typography className="table-heading-top">All Transactions</Typography>
      <DisplayRecordsTable
        rowsRecords={startDate && endDate ? filteredRecords : customerRecords}
        columnsRecords={columnsData}
        loading={loading}
      />
    </>
  );
};
// Defining Prop Types
AllRewardsPoints.propTypes = {
  customerRecords: PropTypes.array,
  loading: PropTypes.bool,
};

export default AllRewardsPoints;
