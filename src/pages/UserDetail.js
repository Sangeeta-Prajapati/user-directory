import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchUsers } from "../services/api";
import Loader from "../components/Loader";

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUsers().then(data => {
      const found = data.find(u => u.id === parseInt(id));
      setUser(found);
    });
  }, [id]);

  if (!user) return <Loader />;

  return (
    <div className="detail-container">
      <div className="detail-card">
        <button className="btn back-btn" onClick={() => navigate("/")}>
          ← Back
        </button>

        <h2 className="detail-title">{user.name}</h2>

        <div className="detail-item">
          <span>Email:</span>
          <p>{user.email}</p>
        </div>

        <div className="detail-item">
          <span>Phone:</span>
          <p>{user.phone}</p>
        </div>

        <div className="detail-item">
          <span>Website:</span>
          <p>{user.website}</p>
        </div>

        <div className="detail-item">
          <span>Company:</span>
          <p>{user.company.name}</p>
        </div>

        <div className="detail-item">
          <span>City:</span>
          <p>{user.address.city}</p>
        </div>
      </div>
    </div>
  );
}

export default UserDetail;