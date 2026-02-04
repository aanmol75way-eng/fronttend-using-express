import { Card, CardContent, Typography, Button } from "@mui/material";
import { useEffect, useState } from "react";
import { getAllJobs } from "../api/getApi";
import type { Job } from "../types/jobTypes";
import { Link } from "react-router-dom";

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      const res = await getAllJobs();
      console.log("API Data:", res);

      if (res?.success) {
        setJobs(res.data ?? []);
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
    fetchJobs();
  }, []);

  if (loading) return <h3>Loading...</h3>;
  if (error) return <h3>{error}</h3>;

  return (
    <div className="max-w-7xl mx-auto my-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 md:grid-cols-3  gap-5">
      {jobs.map((item) => (
        <Card key={item._id} sx={{ width: 280, p: 2, borderRadius: 2 }}>
          <CardContent>
            {/* Job Role */}
            <Typography variant="h6" fontWeight="bold">
              {item.jobRole}
            </Typography>

            {/* Company */}
            <Typography variant="body2" color="text.secondary" mt={1}>
              {item.companyName}
            </Typography>

            {/* Skills */}
            <Typography variant="body2" color="text.secondary">
              {item.jobSkill?.join(", ")}
            </Typography>

            {/* Status */}
            <Typography variant="body2" mt={1}>
              Status: {item.jobStatus ? "Active" : "Inactive"}
            </Typography>

            <Button
              fullWidth
              variant="contained"
              size="small"
              sx={{ mt: 2 }}
            >
              <Link to={`/dashboard/application/${item._id}`}>Apply</Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
