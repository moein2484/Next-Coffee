import PageHeader from "@/component/modules/PageHeader/PageHeader";
import Pricing from "@/component/templates/Menue/pricing";
import React from "react";
async function getMenue() {
  const res = await fetch("http://localhost:4000/menu", {
    next: {
      revalidate: 60 * 60 * 12,
    },
  });
  return res?.json();
}

export default async function page() {
  const menuData = (await getMenue()) || [];
  console.log({ menuData });
  return (
    <div>
      <PageHeader route="menu" />
      <Pricing data={menuData} />
    </div>
  );
}
