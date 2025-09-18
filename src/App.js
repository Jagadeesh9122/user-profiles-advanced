import React, { useEffect, useState } from "react";
import { Row, Col, Spin, Modal, Form, Input, Button, message } from "antd";
import axios from "axios";
import UserCard from "./components/UserCard";
import AnalyticsBoard from "./components/AnalyticsBoard";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [form] = Form.useForm();

  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all");


  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
       
        const enrichedUsers = res.data.map((u) => ({ ...u, liked: false }));
        setUsers(enrichedUsers);
        setLoading(false);
      })
      .catch(() => {
        message.error("Failed to fetch users");
        setLoading(false);
      });
  }, []);


  const openEditModal = (user) => {
    setEditingUser(user);
    form.setFieldsValue(user);
  };


  const handleUpdate = () => {
    form.validateFields().then((values) => {
      setUsers((prev) =>
        prev.map((u) => (u.id === editingUser.id ? { ...u, ...values } : u))
      );
      setEditingUser(null);
      message.success("User updated successfully");
    });
  };

  const toggleLike = (id) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, liked: !u.liked } : u))
    );
  };


  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    message.success("User deleted");
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery) ||
      user.email.toLowerCase().includes(searchQuery);

    const matchesFilter =
      filter === "all" ||
      (filter === "liked" && user.liked) ||
      (filter === "unliked" && !user.liked);

    return matchesSearch && matchesFilter;
  });

  return (
    <div style={{ padding: 20 }} className="app-container">
      {loading ? (
        <div style={{ textAlign: "center", marginTop: 100 }}>
          <Spin size="large" />
        </div>
      ) : (
        <div>
          
          <AnalyticsBoard users={users} />

          <div className="search-filter-bar">
            <Input.Search
              placeholder="Search users by name or email"
              allowClear
              onChange={(e) => setSearchQuery(e.target.value.toLowerCase())}
              style={{ maxWidth: 400 }}
            />
            <select
              className="filter-dropdown"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All</option>
              <option value="liked">Liked</option>
              <option value="unliked">Unliked</option>
            </select>
          </div>
          <Row gutter={[16, 16]}>
            {filteredUsers.map((user) => (
              <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
                <UserCard
                  user={user}
                  onEdit={() => openEditModal(user)}
                  onLike={() => toggleLike(user.id)}
                  onDelete={() => deleteUser(user.id)}
                />
              </Col>
            ))}

            {filteredUsers.length === 0 && (
              <p
                style={{
                  padding: 20,
                  textAlign: "center",
                  width: "100%",
                  fontWeight: 500,
                }}
              >
                No users found.
              </p>
            )}
          </Row>
        </div>
      )}
      <Modal
        title={<span style={{ fontWeight: 600 }}>Edit User</span>}
        open={!!editingUser}
        onCancel={() => setEditingUser(null)}
        footer={null}
        centered
        bodyStyle={{ padding: "20px 30px" }}
      >
        <Form form={form} layout="vertical" onFinish={handleUpdate}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: "email" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Phone">
            <Input />
          </Form.Item>
          <Form.Item name="website" label="Website">
            <Input />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            Save Changes
          </Button>
        </Form>
      </Modal>
    </div>
  );
}

export default App;
