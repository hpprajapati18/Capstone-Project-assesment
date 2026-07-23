import { useGetApiStatusQuery } from "../services/productsApi";

export default function ApiStatusBadge() {
  const { isLoading, isFetching, isSuccess, isError } = useGetApiStatusQuery(
    undefined,
    {
      pollingInterval: 60000,
      refetchOnFocus: true,
      refetchOnReconnect: true,
    },
  );

  const state = isError
    ? "offline"
    : isLoading || isFetching
      ? "checking"
      : isSuccess
        ? "online"
        : "checking";

  return (
    <span className={`api-status api-status--${state}`} title="RTK Query API status">
      <span className="api-status__dot" />
      {state === "online"
        ? "API live"
        : state === "offline"
          ? "API offline"
          : "Checking API"}
    </span>
  );
}
