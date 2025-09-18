import React from "react";
import { Card } from "antd";
import { HeartOutlined, HeartFilled, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import "./UserCard.css"; 

const UserCard = ({ user, onEdit, onLike, onDelete }) => {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  return (
    <Card
      className="user-card"
      cover={
        <div className="avatar-container">
          <img alt={user.username} src={avatarUrl} className="avatar-img" />
        </div>
      }
      actions={[
        user.liked ? (
          <HeartFilled  className="action-like liked" onClick={onLike} key="like" />
        ) : (
          <HeartOutlined className="action-like" onClick={onLike} key="like" />
        ),
        <EditOutlined className="action-edit" onClick={onEdit} key="edit" />,
        <DeleteOutlined className="action-delete" onClick={onDelete} key="delete" />
      ]}
    >
      <Card.Meta
        title={<span className="user-name">{user.name}</span>}
        description={
          <div className="user-info">
            <p className="user-info-p"><span className="user-info-h">Email : </span>{user.email}</p>
            <p className="user-info-p"><span className="user-info-h">Phone : </span>{user.phone}</p>
            <p className="user-info-p"><span className="user-info-h">Website : </span> {user.website}</p>
            <p className="user-info-p"><span className="user-info-h">Company : </span> {user.company?.name}</p>
          </div>
        }
      />
    </Card>
  );
};

export default UserCard;
