import React from "react";
import { ToastContainer, toast, ToastPosition } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface NotificationAlertProps {
  message: string;
  type: "success" | "error" | "info" | "warning";
  duration?: number; // in milliseconds, 0 for sticky
}

const showNotification = ({
  message,
  type,
  duration = 3000,
}: NotificationAlertProps) => {
  const options = {
    position: "top-center" as ToastPosition,
    autoClose: duration > 0 ? duration : (false as const),
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
  };

  switch (type) {
    case "success":
      toast.success(message, options);
      break;
    case "error":
      toast.error(message, options);
      break;
    case "info":
      toast.info(message, options);
      break;
    case "warning":
      toast.warn(message, options);
      break;
    default:
      toast(message, options);
  }
};

const NotificationAlert: React.FC = () => {
  return <ToastContainer />;
};

export { NotificationAlert, showNotification };
