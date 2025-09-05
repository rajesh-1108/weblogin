import { useState } from "react";
import axios from "axios"; // ✅ import axios
import "./App.css";

function App() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [data, setData] = useState("");

  const handle = (event) => {
    setUser(event.target.value);
  };

  const handlePass = (e) => {
    setPass(e.target.value);
  };

  const sub = async () => {
    try {
      const response = await axios.get(
        `https://weblogin-p.onrender.com/login?username=${user}&password=${pass}`
      );
      setData(response.data); // ✅ store response
      console.log(response.data);

    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="p-4">
      <input
        type="text"
        name="username"
        placeholder="Enter username"
        className="border border-gray-700 p-2 mb-2"
        onChange={handle}
      />
      <br />
      <input
        type="password" // ✅ password type
        name="password"
        placeholder="Enter password"
        className="border border-gray-600 p-2 mb-2"
        onChange={handlePass}
      />
      <br />
      <button
        onClick={sub} // ✅ use onClick
        className="border p-3 bg-blue-500 text-white"
      >
        Submit
      </button>

      {/* show server response */}
      {data && <p className="mt-3">Response: {data}</p>}
    </div>
  );
}

export default App;

