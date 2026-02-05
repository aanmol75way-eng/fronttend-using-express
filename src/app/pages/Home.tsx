import { Card, CardContent, Typography, Button, CardActions } from "@mui/material";
import { useEffect, useState } from "react";
import type { Service } from "../types/jobTypes";
import { Link } from "react-router-dom";
import { getAllServices } from "../api/getApi";

export default function Home() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchServices = async () => {
    try {
      const res = await getAllServices();
      console.log("API Data:", res);

      if (res?.status) {
        setServices(res.data ?? []);
      } else {
        setError("No jobs found");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchServices();
  }, []);

  if (loading) return <h3>Loading...</h3>;
  if (error) return <h3>{error}</h3>;

  return (
    <div className="max-w-7xl mx-auto my-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {services.map((item) => (
        <Card key={item._id} sx={{ width: 280, borderRadius: 2 }}>
          <CardContent>
            {/* Headline */}
            <Typography variant="h6" fontWeight="bold">
              {item.serviceType}
            </Typography>

            <Typography variant="subtitle1" fontWeight="bold" mt={1}>
              {item.serviceName}
            </Typography>

            {/* Description */}
            <Typography variant="body2" color="text.secondary" mt={1}>
              {item.serviceDescription}
            </Typography>
          </CardContent>

          {/* Apply Button */}
          <CardActions sx={{ p: 2 }}>
            <Button fullWidth variant="contained" size="small">
              <Link
                to={`/dashboard/application/${item._id}`}
                style={{ color: "inherit", textDecoration: "none" }}
              >
                Apply
              </Link>
            </Button>
          </CardActions>
        </Card>
      ))}
    </div>
  );
}
