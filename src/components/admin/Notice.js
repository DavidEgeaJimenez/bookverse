import { getErrorMessage } from "@/lib/utils";
export default function Notice({ error }) {
  if (!error) return null;
  return <div className="notice notice-error" role="alert">{getErrorMessage(error)}</div>;
}
