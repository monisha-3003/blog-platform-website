const Toast = ({ message, type }) => {
  const color = type === "error" ? "bg-rose-600" : "bg-emerald-600";

  return (
    <div className={`fixed right-4 top-20 z-50 rounded-md px-4 py-3 text-sm font-medium text-white shadow-lg ${color}`}>
      {message}
    </div>
  );
};

export default Toast;
