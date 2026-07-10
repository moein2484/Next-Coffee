import PageHeader from "@/component/modules/PageHeader/PageHeader";
import Comments from "@/component/templates/testmonial/Comments";
import React from "react";
async function getComments() {
  const res = await fetch("http://localhost:4000/comments", {
    next: {
      revalidate: 60 * 60 * 12,
    },
  });
  return res?.json();
}
export default async function page() {
  const comments = (await getComments()) || [];
  return (
    <div>
      <PageHeader route="testmonial" />
      <Comments data={comments} />
    </div>
  );
}
