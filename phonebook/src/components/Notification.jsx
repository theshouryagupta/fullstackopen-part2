const Notification = ({ notification }) => {
  if (notification.message === null) {
    return null;
  }

  const notificationStyle = {
    background: 'lightgrey',
    fontSize: '20px',
    borderStyle: 'solid',
    borderRadius: '5px',
    padding: '10px',
    marginBottom: '10px',
  };

  if (notification.type === 'success') {
    notificationStyle.color = 'green';
  } else {
    notificationStyle.color = 'red';
  }

  return <div style={notificationStyle}>{notification.message}</div>;
};

export default Notification;
