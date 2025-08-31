const Message = () => {
  const messages = [
    {
      name: "James Smith",
      text: "Hey how are you doing",
      time: "6 minutes ago",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "alison mars",
      text: "How are you?",
      time: "6 days ago",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Richard John",
      text: "hi",
      time: "6 days ago",
      img: "https://randomuser.me/api/portraits/men/11.jpg",
    },
    {
      name: "John Warren",
      text: "This is a Bluetooth speaker",
      time: "14 days ago",
      img: "https://i.pravatar.cc/150?img=5",
    },
  ];

  return (
    <div className={`p-5 shadow-sm bg-white rounded m-4 md:hidden lg:block sm:hidden fixed`}>
      <h6 className="mb-3 font-bold">Recent Messages</h6>
      {messages.map((msg, index) => (
        <div key={index} className="flex items-center justify-between mb-3 p-2">
          <div className="flex items-center gap-2">
            <img
              src={msg.img}
              alt="profile"
              className="rounded-full"
              style={{ width: "40px", height: "40px", objectFit: "cover" }}
            />
            <div>
              <div className="font-semibold">{msg.name}</div>
              <div className="text-gray-500 text-sm">{msg.text}</div>
            </div>
          </div>
          <div className="text-gray-500 text-[10px]">{msg.time}</div>
        </div>
      ))}
    </div>
  );
};

export default Message;
