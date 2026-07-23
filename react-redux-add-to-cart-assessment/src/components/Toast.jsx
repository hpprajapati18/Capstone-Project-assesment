import { CheckCircle2, CircleAlert, X } from "lucide-react";
import { useUI } from "../context/UIContext";

export default function Toast() {
  const { toast, dismissToast } = useUI();
  if (!toast) return null;

  const isError = toast.type === "error";

  return (
    <div
      className={`toast toast--${isError ? "error" : "success"}`}
      role={isError ? "alert" : "status"}
    >
      {isError ? <CircleAlert size={19} /> : <CheckCircle2 size={19} />}
      <span>{toast.message}</span>
      <button type="button" onClick={dismissToast} aria-label="Dismiss notification">
        <X size={15} />
      </button>
    </div>
  );
}
