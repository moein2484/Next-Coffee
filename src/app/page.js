import Image from "next/image";
import styles from "./page.module.css";
import Slider from "@/component/templates/index/Slider";
import About from "@/component/templates/index/About";
import Services from "@/component/templates/index/Services";
import Offer from "@/component/templates/index/Offer";
import Menu from "@/component/templates/index/Menu";
import Reservation from "@/component/templates/index/Reservation";
import Testimonials from "@/component/templates/index/Testimonials";
import Footer from "@/component/modules/Footer/Footer";

async function getServices() {
  const res = await fetch("http://localhost:4000/services", {
    next: {
      revalidate: 60 * 60 * 12,
    },
  });
  return res.json();
}

async function getMenu() {
  const res = await fetch("http://localhost:4000/menu", {
    next: {
      revalidate: 60 * 60 * 12,
    },
  });
  return res?.json();
}
async function getComments() {
  const res = await fetch("http://localhost:4000/comments", {
    next: {
      revalidate: 60 * 60 * 12,
    },
  });
  return res?.json();
}

export default async function Home() {
  const services = (await getServices()) || [];
  const data = (await getMenu()) || [];
  const comments = (await getComments()) || [];

  return (
    <div>
      <Slider />
      <About />
      <Services services={services} />
      <Offer />
      <Menu data={data} />
      <Reservation />
      <Testimonials data={comments} />
      <Footer />
    </div>
  );
}
