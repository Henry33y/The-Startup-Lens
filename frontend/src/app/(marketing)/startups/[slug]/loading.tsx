// Shown while the startup detail fetches the profile and related records.
import RouteLoading from "@/components/shared/loading/RouteLoading";

const Loading = () => {
  return <RouteLoading variant="profile" label="Loading startup profile" />;
}

export default Loading;
