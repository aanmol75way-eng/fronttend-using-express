import { useEffect, useState } from "react";
import type { Application } from "../types/jobTypes";
import { getApplication } from "../api/getApi";
import type { RootState } from "../redux/store/store";
import { useSelector } from "react-redux";

const Cart = () => {
  const [data, setData] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  let token = useSelector((state: RootState) => state.user.token) as string
  const fetchApplication = async () => {
    try {
      const res = await getApplication(token);

      if (res?.status) {
        setData(res.data);
      } else {
        setError("No applications found");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplication();
  }, []);


  return (
    <div className="w-full flex justify-center px-3 sm:px-4 mt-10">
      <div className="w-full max-w-[1180px]">
        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-600 py-10">
            Loading applications...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="text-center text-red-500 py-10">
            {error}
          </p>
        )}

        {/* Table */}
        {!loading && !error && (
          <div className="overflow-x-auto bg-white rounded-xl shadow">
            <table className="min-w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                    Username
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                    Email
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                    Service Type
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold text-gray-700">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {data.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="text-center py-8 text-gray-500"
                    >
                      No applications available
                    </td>
                  </tr>
                ) : (
                  data.map((item) => (
                    <tr
                      key={item._id}
                      className="hover:bg-gray-50 transition"
                    >
                      <td className="px-4 sm:px-6 py-4 text-sm text-gray-800">
                        {item.userName}
                      </td>

                      <td className="px-4 sm:px-6 py-4 text-sm text-gray-600 break-all">
                        {item.userEmail}
                      </td>

                      <td className="px-4 sm:px-6 py-4">
                        <span className="inline-block px-3 py-1 text-xs sm:text-sm rounded-full bg-blue-100 text-blue-700">
                          {item.serviceId.serviceType}-{item.serviceId.serviceName}
                        </span>
                      </td>

                      <td className="px-4 sm:px-6 py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 text-xs sm:text-sm font-medium rounded-full`}
                        >
                          {item.bugStatus}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
