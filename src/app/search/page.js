import PageHeader from "@/component/modules/PageHeader/PageHeader";
import Result from "@/component/templates/search/Result";

async function getSearch(q) {
  const response = await fetch("http://localhost:4000/menu", {
    cache: "no-store", // SSR
  });
  const data = await response.json();
  return data.filter(
    (item) =>
      item?.type?.toLowerCase().includes(q?.toLowerCase()) ||
      item?.title?.toLowerCase().includes(q?.toLowerCase()),
  );
}

export default async function Page({ searchParams }) {
  const { q = "" } = await searchParams;
  const dataSearch = await getSearch(q);
  console.log({ dataSearch });
  return (
    <div>
      <PageHeader route="search" />
      <Result searchResult={dataSearch} />
    </div>
  );
}
