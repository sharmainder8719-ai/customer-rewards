import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import DisplayRecordsTable from "./common/DisplayRecordsTable";
import { monthNames } from "../utils/constants";
import { getUniqueCustomerData, sortCustomerData } from "../utils/common";
import moment from "moment";
import PropTypes from "prop-types";

const presentYear = moment().year();

const MonthlyRewardPoints = React.memo(
  ({ customerRecords, customerIds, loading }) => {
    const [monthWiseData, setMonthWiseData] = useState({
      allYearRecords: [],
      singleYearRecords: [],
    });
    const [showYear, setShowYear] = useState("All");
    const yearsList = getUniqueCustomerData(customerRecords, "year");

    useEffect(() => {
      monthlyRewardPoints();
    }, [customerRecords, customerIds]);

    useEffect(() => {
      if (showYear !== "All") {
        filterPointsByYear(monthWiseData, showYear);
      }
    }, [showYear]);

    /**
     * Get list of latest three months.
     * @param {Number} startIndex - first Index.
     * @param {Number} endIndex - last Index.
     * @returns {Array} Month names.
     */
    const getlatestThreeMonths = (startIndex, endIndex) => {
      return monthNames.slice(startIndex, endIndex);
    };

    /**
     * Get the filtered records by year.
     * @param {Object} monthlyData - all months data.
     * @param {Number} yearName - year value.
     */
    const filterPointsByYear = (monthlyData, yearName) => {
      let endMonthIndex;
      let startmonthIndex;
      let latestThreeMonths;
      if (showYear === presentYear) {
        const latestMonthIndex = moment().month();
        endMonthIndex = latestMonthIndex + 1;
        startmonthIndex = endMonthIndex - 3;
        latestThreeMonths = getlatestThreeMonths(
          startmonthIndex,
          endMonthIndex,
        );
      } else if (showYear < presentYear) {
        endMonthIndex = 12;
        startmonthIndex = endMonthIndex - 3;
        latestThreeMonths = getlatestThreeMonths(
          startmonthIndex,
          endMonthIndex,
        );
      }
      const filteredLatestThreeMonths = monthlyData.allYearRecords.filter(
        (item) =>
          latestThreeMonths.some((month) => month.includes(item?.monthName)) &&
          item?.year === yearName,
      );
      setMonthWiseData({
        ...monthWiseData,
        singleYearRecords: filteredLatestThreeMonths,
      });
    };

    /**
     * Filter the records for monthly reward points for each customer in desc order of the Date.
     */
    const monthlyRewardPoints = () => {
      const filterByMonths = monthNames.map((elem) => {
        const FilteredMonthsList = customerRecords.filter(
          (item) =>
            item.monthName.toLowerCase() === elem.toLowerCase() ||
            item.monthName.toLowerCase() === elem.toLowerCase().slice(0, 3),
        );

        return customerIds.map((id) => {
          const filteredIdList = FilteredMonthsList.filter(
            (ele) => ele?.customerId === id,
          );
          const filterByYear = yearsList.map((items) => {
            const filteredYearList = filteredIdList.filter(
              (monthlyData) => items === monthlyData?.year,
            );
            if (filteredYearList.length > 0) {
              const sumMonthlyPoints = filteredYearList.reduce(
                (point, currentPoint) => {
                  return point + currentPoint.rewardPoints;
                },
                0,
              ); // calculating the monthly reward point for each customer.
              return {
                ...filteredYearList[0],
                monthlyRewardPoints: sumMonthlyPoints,
              };
            }
          }); //filter the records as per customer Id.
          return filterByYear.filter((item) => item);
        });
      });

      let finalList = filterByMonths.flat().flat();

      finalList = sortCustomerData(finalList, "purchaseDate");

      let filterDataById = customerIds
        .map((item) => {
          return finalList.filter((data) => item === data?.customerId);
        })
        .flat();

      filterDataById = sortCustomerData(filterDataById, "year");
      setMonthWiseData({ ...monthWiseData, allYearRecords: filterDataById });
    };

    const tableColumns = [
      { field: "customerId", headerName: "Customer Id", flex: 1 },
      { field: "customerName", headerName: "Customer Name", flex: 1 },
      {
        field: "monthName",
        headerName: "Month & Year",
        flex: 1,
        renderCell: (params) => {
          const sliceMonth = params?.value.slice(0, 3);
          return (
            <>
              <span>{sliceMonth}</span>&nbsp;
              <span>{params?.row?.year}</span>
            </>
          );
        },
      },
      {
        field: "monthlyRewardPoints",
        headerName: "Reward Points",
        flex: 1,
      },
    ];

    /**
     * Return the table column data to display in table.
     * @returns {Object} event - values of year.
     */
    const handleChange = (event) => {
      setShowYear(event.target.value);
    };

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
          <Box sx={{ minWidth: 200, background: "#ffffff" }}>
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Year</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                defaultValue={"All"}
                label="Year"
                onChange={handleChange}
              >
                <MenuItem value={"All"}>All</MenuItem>
                {yearsList?.map((year) => {
                  return (
                    <MenuItem key={year} value={year}>
                      {year}
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>
          </Box>
        </Box>
        <Typography className="table-heading-top">
          Monthly Reward Points
        </Typography>
        <DisplayRecordsTable
          rowsRecords={
            showYear === "All"
              ? monthWiseData.allYearRecords
              : monthWiseData.singleYearRecords
          }
          columnsRecords={tableColumns}
          loading={loading}
        />
      </>
    );
  },
);
// Defining Prop Types
MonthlyRewardPoints.propTypes = {
  customerRecords: PropTypes.array,
  customerIds: PropTypes.array,
  loading: PropTypes.bool,
};

export default MonthlyRewardPoints;
