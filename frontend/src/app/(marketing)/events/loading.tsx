// Shown while the events directory fetches live event records.
import RouteLoading from "@/components/shared/loading/RouteLoading";

const Loading = () => {
  return <RouteLoading variant="directory" label="Loading events" />;
}

export default Loading;
