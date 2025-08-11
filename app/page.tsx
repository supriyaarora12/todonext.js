import HomeClient from "./HomeClient";

export default function Page({ searchParams }: { searchParams: { page?: string } }) {
  const page = Number(searchParams?.page || 1);
  return <HomeClient currentPage={page} />;
}
