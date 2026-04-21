const JobCard = ({ job }) => {
  return (
    <div className="job-card">
      <h3>
        {job.title} {job.isNew && <span className="hot">🔥 Hot</span>}
      </h3>
      <p>{job.company} | {job.location}</p>
      <p className="salary">{job.salary}</p>
    </div>
  );
};

export default JobCard;