// Shown while the builder directory fetches live records from the API.
import RouteLoading from "@/components/shared/loading/RouteLoading";

const Loading = () => {
  return <RouteLoading variant="directory" label="Loading builders" />;
}

export default Loading;
