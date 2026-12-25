// Shown while the startup directory fetches live startup records.
import RouteLoading from "@/components/shared/loading/RouteLoading";

const Loading = () => {
  return <RouteLoading variant="directory" label="Loading startups" />;
}

export default Loading;
