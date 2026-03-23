import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../api/userApi";

const Profile = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const res = await getProfile();
    setData(res.data);
  };

  const handleUpdate = async () => {
    await updateProfile(data);
    alert("Updated!");
  };

  return (
    <div>
      <h2>Profile</h2>

      <input
        value={data.name || ""}
        onChange={(e) => setData({...data, name: e.target.value})}
      />

      <input
        value={data.email || ""}
        onChange={(e) => setData({...data, email: e.target.value})}
      />

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
};

export default Profile;