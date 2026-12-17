import { Suspense } from "react";
import { Banner } from "@/components/Banner";
import { FolderTile } from "@/components/Cards";
import { HomeSearch } from "@/components/HomeSearch";
import { TextField } from "@/components/TextField";
import { ThemeToggle } from "@/components/ThemeToggle";
import { homeFolders } from "@/lib/folders";

export default function Home() {
  const folders = (
    <div className="grid grid-cols-2 justify-items-center gap-x-2 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {homeFolders().map((f) => (
        <FolderTile key={f.id} folder={f} />
      ))}
    </div>
  );

  return (
    <main className="mx-auto w-full max-w-[1008px] px-4 pb-16 pt-3">
      <Banner title="Playground" name="home" tall>
        <div className="absolute right-3 top-3">
          <ThemeToggle onBanner />
        </div>
      </Banner>
      <div className="mt-6">
        <Suspense
          fallback={
            <div className="flex flex-col gap-10">
              <TextField name="q" type="search" label="Search prototypes and docs" icon="search" large />
              {folders}
            </div>
          }
        >
          <HomeSearch>{folders}</HomeSearch>
        </Suspense>
      </div>
    </main>
  );
}
