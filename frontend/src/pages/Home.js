import { useState } from "react";
import LogoImage from "../images/logo.png";
import Table from "./Table";
import { FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    company: "",
    expiry: "",
    agents: "",
    crm: "",
    product: "",
    build: "",
    awsId: "",
  });
  const [editId, setEditId] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const refreshData = () => {
    setRefreshTrigger(!refreshTrigger);
  };
  const handleModalToggle = () => {
    setIsModalOpen(!isModalOpen);
    setFormData({
      company: "",
      expiry: "",
      agents: "",
      crm: "",
      product: "",
      build: "",
      awsId: "",
    });
    setEditId(null);
    setIsUpdating(false);
  };

  const addRow = async () => {
    const token = localStorage.getItem("token");
    const url = editId ? `/api/license/${editId}` : "/api/license";
    const method = editId ? "PUT" : "POST";
    const headers = {
      Authorization: token ? `Bearer ${token}` : undefined,
    };
    try {
      const response = await fetch(url, {
        method,
        headers: {
          ...headers,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const result = await response.json();
      console.log("result", result);
      setIsModalOpen(false);
      setFormData({
        company: "",
        expiry: "",
        agents: "",
        crm: "",
        product: "",
        build: "",
        awsId: "",
      });

      setIsUpdating(false);
      refreshData();
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleClose = () => {
    localStorage.removeItem("token");
    setTimeout(() => {
      navigate("/Login");
    }, 1000);
  };

  const modelHandleSubmit = (e) => {
    e.preventDefault();
    addRow();
  };
  const handleEdit = (item) => {
    setFormData({
      company: item.company,
      expiry: item.expiry.split("T")[0],
      agents: item.agents,
      crm: item.crm,
      product: item.product,
      build: item.build,
      awsId: item.awsId,
    });
    setIsUpdating(true);
    setIsModalOpen(true);
    setEditId(item._id);
  };
  // Product enter here
  const products = [
    "Gohighlevel CTI Connector",
    "MSCRM CTI Connector",
    "Octave HubSpot CTI Connector",
    "Octave Vision(WallBoard)",
    "MultiChat",
    "Octave Agent Desktop",
    "Supervisor Case Management",
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <div className="flex justify-between items-center p-4 bg-white shadow-md h-20">
        <img src={LogoImage} alt="logo image" className="h-12 w-auto" />
        <h2 className="text-2xl font-bold">License Manager</h2>
        <div className="flex justify-center items-center">
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            onClick={handleModalToggle}
          >
            Add New License
          </button>
          {/* <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Logout
          </button> */}
          <FiLogOut
            onClick={handleClose}
            className="text-2lx w-[48px] h-[24px] cursor-pointer"
          />
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
            <span
              className="text-gray-500 cursor-pointer float-right text-2xl"
              onClick={handleModalToggle}
            >
              &times;
            </span>
            <h3 className="text-xl text-center mb-4">
              {editId ? "Update License Data" : "Add New License Data"}
            </h3>
            <form onSubmit={modelHandleSubmit}>
              <div className="mb-4 ">
                <label className="block text-gray-700">Company:</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700">
                  License Expiry Date:
                </label>
                <input
                  type="date"
                  name="expiry"
                  value={formData.expiry}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700">Product:</label>
                <select
                  name="product"
                  value={formData.product}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                >
                  <option value="">Select a product</option>
                  {products.map((product, index) => (
                    <option key={index} value={product}>
                      {product}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700">No of Agents:</label>
                <input
                  type="number"
                  name="agents"
                  value={formData.agents}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700">CRM ID:</label>
                <input
                  type="text"
                  name="crm"
                  value={formData.crm}
                  required
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700">Build:</label>
                <input
                  type="text"
                  name="build"
                  value={formData.build}
                  required
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700">AWS ID:</label>
                <input
                  type="text"
                  name="awsId"
                  value={formData.awsId}
                  required
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
              <button className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600">
                {editId ? "Update Data" : "Add Data"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      <Table handleEdit={handleEdit} refreshTrigger={refreshTrigger} />
    </div>
  );
};

export default Home;
