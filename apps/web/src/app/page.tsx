import { VideosList } from "../components/videos/videosList";

export default function Home() {
  return (
    <div className="flex p-4 bg-zinc-50 font-sans dark:bg-black">
      <VideosList />
    </div>
  );
}
