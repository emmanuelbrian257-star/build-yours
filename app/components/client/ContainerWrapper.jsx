import client from "@/app/lib/sanity/client";
import React, { useEffect, useState } from "react";
import ExperienceCard from "./Experience";
import { useSelector } from "react-redux";
import Player from "./Player";
import { groq } from "next-sanity";

const ContainerWrapper = () => {
  const { card: cardDetails } = useSelector((state) => state.global);

  console.log(cardDetails, "cardDetails");

  return (
    <div>
      <div className="lg:h-screen max-h-screen sm:py-32">
        <Player showControl={false} src={"/assets/presentation.mp4"} />
      </div>
      <div>
        <ExperienceCard
          cardDetails={cardDetails?.card.slice()}
          layout={"1-column-left"}
        />
      </div>
      <div></div>
    </div>
  );
};

export default ContainerWrapper;
