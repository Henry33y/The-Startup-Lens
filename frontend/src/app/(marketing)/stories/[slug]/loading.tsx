// Shown while the story detail fetches the full article.
import RouteLoading from "@/components/shared/loading/RouteLoading";

const Loading = () => {
  return <RouteLoading variant="article" label="Loading story" />;
}

export default Loading;
