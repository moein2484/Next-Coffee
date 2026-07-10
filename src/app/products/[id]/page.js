import Details from "@/component/templates/Contact/Details";
import Comments from "@/component/templates/Product/Comments";
import ProductsDetails from "@/component/templates/Product/ProductDetails";

async function getProduct(id) {
  const response = await fetch(`http://localhost:4000/menu/${id}`, {
    cache: "no-store",
  });
  return response.json();
}
async function getProductComments(id) {
  const response = await fetch(`http://localhost:4000/comments`, {
    cache: "no-store",
  });
  const data = await response?.json();
  return data?.filter((item) => item.productID == Number(id));
}

export default async function Page({ params }) {
  const { id } = await params;

  const product = await getProduct(id);
  const productComments = await getProductComments(id);

  console.log({ productComments });

  return (
    <div>
      <ProductsDetails data={product} />
      <Comments data={productComments} />
    </div>
  );
}
