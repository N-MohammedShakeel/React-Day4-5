// import { useState } from "react";
// import { Button, Flex } from "antd";
// function App() {
//   let [flag, setFlag] = useState("start");

//   const showSS = () => {
//     if (flag === "start") {
//       setFlag("stop");
//     } else if (flag === "stop") {
//       setFlag("start");
//     } else {
//       setFlag("resmue");
//     }
//   };

//   return (
//     <div className="d1">
//       <Flex gap="small" wrap>
//         {flag == "start" ? (
//           <Button
//             onClick={() => {
//               showSS();
//               setFlag("stop");
//             }}
//             type="text"
//           >
//             Start
//           </Button>
//         ) : flag == "stop" ? (
//           <Button
//             onClick={() => {
//               showSS();
//               setFlag("resume");
//             }}
//             type="text"
//           >
//             Stop
//           </Button>
//         ) : (
//           <Button
//             onClick={() => {
//               showSS();
//               setFlag("start");
//             }}
//             type="text"
//           >
//             Resume
//           </Button>
//         )}
//       </Flex>
//     </div>
//   );
// }

// export default App;

// import { useEffect, useState } from "react";
// import { Button, Modal } from "antd";
// import { LoadingOutlined } from "@ant-design/icons";
// import { Spin } from "antd";

// const App = () => {
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const [bookname, setBookname] = useState("");
//   const [code, setCode] = useState("");
//   const [price, setPrice] = useState("");
//   const [qty, setQty] = useState("");
//   let [users, setUsers] = useState([]);
//   const [books, setBooks] = useState([]);

//   useEffect(() => {
//     fetch("https://api.escuelajs.co/api/v1/users")
//       .then((res) => res.json())
//       .then((data) => setUsers(data))
//       .catch((err) => console.error(err));
//   }, []);

//   const showModal = () => {
//     setIsModalOpen(true);
//   };

//   const handleOk = () => {
//     const obj = {
//       bookname,
//       code,
//       price,
//       qty,
//     };

//     setBooks([...books, obj]);

//     setIsModalOpen(false);

//     setBookname("");
//     setCode("");
//     setPrice("");
//     setQty("");
//   };

//   const handleCancel = () => {
//     setIsModalOpen(false);
//   };

//   return (
//     <>
//       {users.length > 0 ? (
//         users.map((user) => (
//           <div key={user.id}>
//             <h2>{user.name}</h2>
//             <p>{user.email}</p>
//           </div>
//         ))
//       ) : (
//         <Spin indicator={<LoadingOutlined spin />} size="large" />
//       )}
//       <div style={{ padding: "20px" }}>
//         <Button type="primary" onClick={showModal}>
//           Add Book
//         </Button>

//         <Modal
//           title="Book Form"
//           open={isModalOpen}
//           onOk={handleOk}
//           onCancel={handleCancel}
//         >
//           <input
//             type="text"
//             placeholder="Enter Book Name"
//             value={bookname}
//             onChange={(e) => setBookname(e.target.value)}
//           />

//           <br />
//           <br />

//           <input
//             type="text"
//             placeholder="Enter Code"
//             value={code}
//             onChange={(e) => setCode(e.target.value)}
//           />

//           <br />
//           <br />

//           <input
//             type="number"
//             placeholder="Enter Price"
//             value={price}
//             onChange={(e) => setPrice(e.target.value)}
//           />

//           <br />
//           <br />

//           <input
//             type="number"
//             placeholder="Enter Qty"
//             value={qty}
//             onChange={(e) => setQty(e.target.value)}
//           />
//         </Modal>

//         <hr />

//         <h2>Book List</h2>

//         {books.map((b, index) => (
//           <div key={index}>
//             <h3>{b.bookname}</h3>
//             <p>Code : {b.code}</p>
//             <p>Price : {b.price}</p>
//             <p>Qty : {b.qty}</p>
//             <hr />
//           </div>
//         ))}
//       </div>
//     </>
//   );
// };

// export default App;

import { useEffect, useState } from "react";
import { Button, message, Popconfirm } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import { Spin } from "antd";
import { Input, QRCode, Space } from "antd";

const App = () => {
  const [messageApi, holder] = message.useMessage();
  let [users, setUsers] = useState([]);
  const [text, setText] = useState("Bus Number: 1234");

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []);

  const confirm = (id) => {
    let updatedUsers = users.filter((user) => user.id != id);
    setUsers(updatedUsers);
    messageApi.success("Deleted Successfully");
  };

  const cancel = (e) => {
    console.log(e);
    messageApi.error("Deletion Cancelled");
  };

  return (
    <>
      <Space vertical align="center">
        <QRCode value={text || "-"} />
        <Input
          placeholder="-"
          maxLength={60}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </Space>
      {holder}
      {users.length > 0 ? (
        users.map((user) => (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <Popconfirm
              title="Delete the User"
              description="Are you sure to delete this User?"
              onConfirm={() => confirm(user.id)}
              onCancel={cancel}
              okText="Yes"
              cancelText="No"
            >
              <Button danger>Delete</Button>
            </Popconfirm>
            <hr />
          </div>
        ))
      ) : (
        <Spin indicator={<LoadingOutlined spin />} size="large" />
      )}
    </>
  );
};

export default App;
