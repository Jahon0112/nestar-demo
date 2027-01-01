//@ts-ignore
import Advertisement from "@/libs/components/homepage/Advertisement";
//@ts-ignore
import PopularProperties from "@/libs/components/homepage/PopularProperties";
//@ts-ignore
import TopAgents from "@/libs/components/homepage/TopAgents";
//@ts-ignore
import TopProperties from "@/libs/components/homepage/TopProperties";
//@ts-ignore
import TrendProperties from "@/libs/components/homepage/TrendProperties";
import withLayoutMain from "@/libs/components/layout/LayoutHome";
import { Stack } from "@mui/material";
import { NextPage } from "next";
//@ts-ignore
import "swiper/css";
//@ts-ignore
import "swiper/css/pagination";
//@ts-ignore
import "swiper/css/navigation";

const Home: NextPage = () => {
  return (
    <Stack className={"home-page"}>
      <TrendProperties />
      <PopularProperties />
      <Advertisement />
      <TopProperties />
      <TopAgents />
    </Stack>
  );
};

export default withLayoutMain(Home);
