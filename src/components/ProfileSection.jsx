const ProfileSection = ({ name, role, bio }) => {
  return (
    <section className="profile">
      <h2>{name}</h2>  
      <h4>{role}</h4>
      <p>{bio}</p>

     <span className={true ? "badge green" : "badge gray"}>
      {true ? "🟢 Hiring Me" : "⚪ Not Looking"}
      </span>
    </section>
  );
};

export default ProfileSection;