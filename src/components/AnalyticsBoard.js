import React from "react";
import { Card, Row, Col, Statistic } from "antd";
import { UserOutlined, HeartFilled, HeartOutlined, ApartmentOutlined } from "@ant-design/icons";
import "./AnalyticsBoard.css";

const AnalyticsBoard = ({ users }) => {
  const totalUsers = users.length;
  const totalLikes = users.filter(u => u.liked).length;
  const unliked = totalUsers - totalLikes;
  const uniqueCompanies = new Set(users.map(u => u.company?.name)).size;

  return (
    <div className="analytics-container">
        <h1 className="profile-analytics">Profile Analytics Board</h1>
    <Row gutter={[16, 16]} className="analytics-row">
      <Col xs={12} md={6}>
        <Card className="analytics-card">
          <Statistic title="Total Users" value={totalUsers} prefix={<UserOutlined />} />
        </Card>
      </Col>
      <Col xs={12} md={6}>
        <Card className="analytics-card">
          <Statistic title="Total Likes" value={totalLikes} prefix={<HeartFilled style={{ color: "red" }} />} />
        </Card>
      </Col>
      <Col xs={12} md={6}>
        <Card className="analytics-card">
          <Statistic title="Unliked Users" value={unliked} prefix={<HeartOutlined />} />
        </Card>
      </Col>
      <Col xs={12} md={6}>
        <Card className="analytics-card">
          <Statistic title="Companies" value={uniqueCompanies} prefix={<ApartmentOutlined />} />
        </Card>
      </Col>
    </Row>
    </div>
  );
};

export default AnalyticsBoard;
