import toast from "react-hot-toast";

const notify = (type, message) => {
  toast[type](message, {
    duration: 10000,
    position: "bottom-center",
    style: {
      background: "#ffffff",
      color: type === "error" ? "#ef4444" : "#1eb35b",
      border: `1px solid ${type === "error" ? "#ef4444" : "#1eb35b"}`,
      width: "500px",
    },
  });
};

export default notify;
