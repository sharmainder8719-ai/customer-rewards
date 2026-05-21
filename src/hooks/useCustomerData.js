import { useState, useEffect } from "react";
import {
  rewardPointsCalculation,
  getUniqueCustomerData,
  sortCustomerData,
} from "../utils/common";
import { useErrorBoundary } from "react-error-boundary"

const useCustomerData = () => {
  const [customerRecords, setCustomerRecords] = useState([]);
  const [customerIds, setCustomerIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showBoundary } = useErrorBoundary();

  useEffect(() => {
    fetchCustomerData();
  }, []);

  // function to fetch the dummy data from the data.json file inside the public folder
  const fetchCustomerData = async () => {
    try {
      setLoading(true);
      const response = await fetch("/data.json");
      if (!response.ok) {
        throw new Error("Error while fetching the data");
      }

      const recordsList = await response.json();
      let rewardList = recordsList?.map((item) => {
        item = {
          ...item,
          rewardPoints: rewardPointsCalculation(item?.price),
        };
        return item;
      });
      rewardList = sortCustomerData(rewardList, "rewardPoints");
      setCustomerRecords(rewardList); // to set the fetched data in a State.
      const customerIdList = getUniqueCustomerData(
        recordsList,
        "customerId",
        "asc",
      ); // Array of unique customer Ids
      setCustomerIds(customerIdList);
    } catch (error) {
      // Triggers the nearest ErrorBoundary immediately
      showBoundary(error);
      console.error(error?.message);
    } finally {
      setLoading(false);
    }
  };

  return { customerRecords, customerIds, loading };
};

export default useCustomerData;
