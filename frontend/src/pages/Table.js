// import { useEffect, useState } from "react";
// import React from "react";
// import { IoMdCopy } from "react-icons/io";
// import { ToastContainer } from "react-toastify";
// // import { handleSuccess } from "../utlits";

// const blinkStyle = `
// @keyframes blink {
//   0%, 100% { opacity: 1; }
//   50% { opacity: 0; }
// }
// .blink {
//   animation: blink 2s infinite;
// }
// `;

// // Inject into the page (useful for component-scoped style in React)
// const styleSheet = document.createElement("style");
// styleSheet.type = "text/css";
// styleSheet.innerText = blinkStyle;
// document.head.appendChild(styleSheet);

// const getExpiryStatus = (expiryDate) => {
//   const current = new Date();
//   const expiry = new Date(expiryDate);
//   const diffInMs = expiry - current;
//   const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

//   if (diffInDays < 0) return "expired";
//   if (diffInDays <= 5) return "expiring";
//   return "valid";
// };


// function Table({ handleEdit, refreshTrigger }) {
//   const [data, setData] = useState({ data: [] });

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const response = await fetch("/api/license", {
//           method: "GET",
//           headers: {
//             Authorization: token ? `Bearer ${token}` : undefined,
//           },
//         });
//         const result = await response.json();
//         setData(result);

//         console.log("data", data);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };

//     fetchData();
//   }, [refreshTrigger]);

//   const handleCopy = (key) => {
//     navigator.clipboard
//       .writeText(key)
//       .then(() => {
//         alert("License key copied to clipboard");
//       })
//       .catch((error) => {
//         console.error("Error copying license key:", error);
//       });
//   };

//   const handleEditClick = (item) => {
//     handleEdit(item); // Call the parent component's function
//   };

//   // const handleDelete = async (id) => {
//   //   // Handle delete functionality here
//   //   if (window.confirm("Are you sure you want to delete this item?")) {
//   //     try {
//   //       const token = localStorage.getItem("token");
//   //       const response = await fetch(`/api/license/${id}`, {
//   //         method: "DELETE",
//   //         headers: {
//   //           Authorization: token ? `Bearer ${token}` : undefined,
//   //         },
//   //       });

//   //       if (response.ok) {
//   //         setData((prevData) => ({
//   //           ...prevData,
//   //           data: prevData.data.filter((item) => item._id !== id),
//   //         }));
//   //       } else {
//   //         throw new Error("Network response was not ok");
//   //       }
//   //     } catch (error) {
//   //       console.error("Error deleting item:", error);
//   //     }
//   //   }
//   // };
//   return (
//     <div className="flex justify-center mt-8">
//       <table className="w-4/5 bg-white shadow-lg rounded-lg">
//         <thead>
//           <tr className="bg-blue-500 text-white">
//             <th className="p-4">Company</th>
//             <th className="p-4">License Expiry Date</th>
//             <th className="p-4">No of Agents</th>
//             {/* <th className="p-4">Company URL</th> */}
//             <th className="p-4">CRM ID</th>
//             <th className="p-4">Latest License Key</th>
//             <th className="p-4">Product</th>
//             <th className="p-4">Build</th>
//             <th className="p-4">AWS ID</th>
//             <th className="p-4">Actions</th> {/* New column for buttons */}
//           </tr>
//         </thead>
//         <tbody id="dataTableBody" className="text-center">
//           {data.data &&
//             data.data?.map((item, index) => (
//               <tr
//                 key={item._id}
//                 className={index % 2 === 0 ? "bg-gray-50" : "bg-gray-100"}
//               >
//                 <td className="p-4">{item.company}</td>
//                 {/* <td className="p-4">
//                   {new Date(item.expiry).toLocaleDateString()}
//                 </td> */}
//                 <td
//                   className={`p-4 font-bold ${
//                     getExpiryStatus(item.expiry) === "expired"
//                       ? "text-red-600"
//                       : getExpiryStatus(item.expiry) === "expiring"
//                       ? "text-yellow-500 blink"
//                       : "text-green-600"
//                   }`}
//                 >
//                   {new Date(item.expiry).toLocaleDateString()}
//                 </td>
//                 <td className="p-4">{item.agents}</td>
//                 <td className="p-4">{item.crm}</td>
//                 <td className="p-4 mt-2 flex flex-row justify-center items-center">
//                   {item.licenseKey.slice(0, 5)}...{item.licenseKey.slice(-5)}
//                   <IoMdCopy
//                     onClick={() => handleCopy(item.licenseKey)}
//                     className="ml-1 cursor-pointer "
//                     disabled={!item.licenseKey}
//                   />
//                 </td>
//                 <td className="p-4">{item.product}</td>
//                 <td className="p-4">{item.build}</td>
//                 <td className="p-4">{item.awsId}</td>
//                 <td className="p-4">
//                   <button
//                     onClick={() => handleEditClick(item)}
//                     className="px-2 py-1 bg-yellow-500 text-white rounded mr-2"
//                   >
//                     Update
//                   </button>
//                   {/* <button
//                     onClick={() => handleDelete(item._id)}
//                     className="px-2 py-1 bg-red-500 text-white rounded"
//                   >
//                     Delete
//                   </button> */}
//                 </td>
//               </tr>
//             ))}
//         </tbody>
//       </table>
//       <ToastContainer />
//     </div>
//   );
// }

// export default Table;


import { useEffect, useState } from "react";
import React from "react";
import { IoMdCopy } from "react-icons/io";
import { ToastContainer } from "react-toastify";

const blinkStyle = `
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
.blink {
  animation: blink 2s infinite;
}
`;
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = blinkStyle;
document.head.appendChild(styleSheet);

const getExpiryStatus = (expiryDate) => {
  const current = new Date();
  const expiry = new Date(expiryDate);
  const diffInMs = expiry - current;
  const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

  if (diffInDays < 0) return "expired";
  if (diffInDays <= 5) return "expiring";
  return "valid";
};

function Table({ handleEdit, refreshTrigger }) {
  const [data, setData] = useState({ data: [] });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("/api/license", {
          method: "GET",
          headers: {
            Authorization: token ? `Bearer ${token}` : undefined,
          },
        });
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [refreshTrigger]);

  const handleCopy = (key) => {
    navigator.clipboard
      .writeText(key)
      .then(() => alert("License key copied to clipboard"))
      .catch((error) => console.error("Error copying license key:", error));
  };

  const handleEditClick = (item) => {
    handleEdit(item);
  };

  // Pagination logic
  const totalPages = Math.ceil(data.data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = data.data.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="flex flex-col items-center mt-8">
      <table className="w-4/5 bg-white shadow-lg rounded-lg">
        <thead>
          <tr className="bg-blue-500 text-white">
            <th className="p-4">Company</th>
            <th className="p-4">License Expiry Date</th>
            <th className="p-4">No of Agents</th>
            <th className="p-4">CRM ID</th>
            <th className="p-4">Latest License Key</th>
            <th className="p-4">Product</th>
            <th className="p-4">Build</th>
            <th className="p-4">AWS ID</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {currentData.map((item, index) => (
            <tr
              key={item._id}
              className={index % 2 === 0 ? "bg-gray-50" : "bg-gray-100"}
            >
              <td className="p-4">{item.company}</td>
              <td
                className={`p-4 font-bold ${
                  getExpiryStatus(item.expiry) === "expired"
                    ? "text-red-600"
                    : getExpiryStatus(item.expiry) === "expiring"
                    ? "text-yellow-500 blink"
                    : "text-green-600"
                }`}
              >
                {new Date(item.expiry).toLocaleDateString()}
              </td>
              <td className="p-4">{item.agents}</td>
              <td className="p-4">{item.crm}</td>
              <td className="p-4 mt-2 flex flex-row justify-center items-center">
                {item.licenseKey.slice(0, 5)}...{item.licenseKey.slice(-5)}
                <IoMdCopy
                  onClick={() => handleCopy(item.licenseKey)}
                  className="ml-1 cursor-pointer"
                />
              </td>
              <td className="p-4">{item.product}</td>
              <td className="p-4">{item.build}</td>
              <td className="p-4">{item.awsId}</td>
              <td className="p-4">
                <button
                  onClick={() => handleEditClick(item)}
                  className="px-2 py-1 bg-yellow-500 text-white rounded mr-2"
                >
                  Update
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="mt-4 flex gap-2 items-center ">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="px-3 py-1 bg-gray-300 z-0 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className="font-medium">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

      <ToastContainer />
    </div>
  );
}

export default Table;
