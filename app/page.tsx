import VideoPortfolioHome from "./components/video-portfolio-home";
import { getProjectBySlug } from "./lib/projects-data";

export default function HomePage() {
  const eventSnap = getProjectBySlug("event-snap")!;
  const taskFlow = getProjectBySlug("taskflow")!;
  const multiMovies = getProjectBySlug("multimovies")!;

  return (
    <VideoPortfolioHome
      eventSnap={eventSnap}
      taskFlow={taskFlow}
      multiMovies={multiMovies}
    />
  );
}
