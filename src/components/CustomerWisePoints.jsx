import React, { useMemo } from "react";
import { Typography } from "@mui/material";
import DisplayRecordsTable from "./common/DisplayRecordsTable";
import { sortCustomerData } from "../utils/common";
import PropTypes from "prop-types";

const CustomerWisePoints = React.memo(
  ({ customerRecords, customerIds, loading }) => {
   
    /**
     * To do the sum of reward points for each customer..
     */
    const customerWiseTotalRewardPoints = useMemo(() => {
      let uniqueCustomersList = customerIds.map((elem) => {
        const filterByCustomerId = customerRecords.filter(
          (item) => item?.customerId === elem,
        ); // filter records with unique customer Id
        const totalPointPerCustomer = filterByCustomerId.reduce(
          (points, currentPoints) => {
            return points + currentPoints.rewardPoints;
          },
          0,
        ); // calculating the reward points for every customer.
        const newCustomerData = {
          id: elem,
          customerId: filterByCustomerId[0]?.customerId,
          customerName: filterByCustomerId[0]?.customerName,
          rewardPoints: totalPointPerCustomer,
        };
        return newCustomerData; // Modified Array with reward points.
      });
      uniqueCustomersList = sortCustomerData(
        uniqueCustomersList,
        "rewardPoints",
      ); // Applied sort  in desc order on reward points
      return uniqueCustomersList
    },[customerRecords, customerIds]);

    const tableColumns = [
      { field: "customerId", headerName: "Customer Id", flex: 1 },
      { field: "customerName", headerName: "Customer Name", flex: 1 },
      { field: "rewardPoints", headerName: "Reward Points", flex: 1 },
    ];

    return (
      <>
        <Typography className="table-heading-top">
          Customer Reward Points
        </Typography>
        <DisplayRecordsTable
          rowsRecords={customerWiseTotalRewardPoints}
          columnsRecords={tableColumns}
          loading={loading}
        />
      </>
    );
  },
);
// Defining Prop Types
CustomerWisePoints.propTypes = {
  customerRecords: PropTypes.array,
  customerIds: PropTypes.array,
  loading: PropTypes.bool,
};

export default CustomerWisePoints;
