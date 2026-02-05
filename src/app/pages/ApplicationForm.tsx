import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store/store";
import type { Service } from "../types/jobTypes";
import { getAllServices } from "../api/getApi";
import type { ApplicationFormState } from "../types/applicationFormSchema";



const ApplicationForm = () => {
  const token = useSelector((store: RootState) => store.user.token);

  const [formData, setFormData] = useState<ApplicationFormState>({
    userName: "",
    userEmail: "",
  });

  const [services, setServices] = useState<Service[]>([]);
  const [selectedServiceId, setSelectedServiceId] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch services
  const fetchServices = async () => {
    try {
      const res = await getAllServices();
      if (res?.status) {
        setServices(res.data);
      } else {
        setError("No services found");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load services");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.userName || !formData.userEmail) {
      alert("All fields are required");
      return;
    }

    if (!selectedServiceId) {
      alert("Please select a service");
      return;
    }

    const payload = {
      ...formData,
      serviceId: selectedServiceId,
    };

    console.log("Submitting payload:", payload);

    try {
      await axios.post("http://localhost:5002/web/application/create",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Application Submitted Successfully");

      // Reset form
      setFormData({ userName: "", userEmail: "" });
      setSelectedServiceId("");
    } catch (err) {
      console.error(err);
      alert("Submission failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center mb-6">
          Apply for Services
        </h2>

        {loading && <p className="text-center">Loading services...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {!loading && !error && (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Username
              </label>
              <input
                name="userName"
                value={formData.userName}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Email
              </label>
              <input
                name="userEmail"
                value={formData.userEmail}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>

            {/* Service Select */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Select Service
              </label>
              <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="">Select Service</option>
                {services.map((service) => (
                  <option key={service._id} value={service._id}>
                    {service.serviceName}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg cursor-pointer hover:bg-blue-700 transition"
            >
              Submit Application
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ApplicationForm;
