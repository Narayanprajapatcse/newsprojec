import Trending from "./Trending";
import Recommended from "./Recommended";

export default function RightPanel() {
  return (
    <div className="h-full overflow-y-auto px-3 py-4 space-y-5">
      <Trending />
      <Recommended />
    </div>
  );
}
