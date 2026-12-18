import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import ContainerWrapper from "../components/client/ContainerWrapper";
import client from "../lib/sanity/client";
import { useSelector } from "react-redux";
import { groq } from "next-sanity";

gsap.registerPlugin(Draggable);

const fetchCardDetailsQuery = groq`*[_type=='experience'][0]`;
const Wrapper = () => {
  const container = useRef();

  const cardDetails = useSelector((state) => state.card);

  return (
    <div ref={container} className="flex flex-col gap-3 relative">
      <div className="sxs:block md:hidden">
        <ContainerWrapper cardDetails={cardDetails} />
      </div>
    </div>
  );
};

export default Wrapper;
