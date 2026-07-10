import PageHeader from "@/component/modules/PageHeader/PageHeader";
import ServicesDetails from "@/component/templates/services/ServicesDetails";

async function getServices() {
  const res = await fetch(`http://localhost:4000/services`, {
    cache: "force-cache",
  });
  return res.json();
}

export default async function Services() {
  const servicesData = await getServices();
  return (
    <>
      <PageHeader route="Services" />
      <ServicesDetails data={servicesData} />
    </>
  );
}