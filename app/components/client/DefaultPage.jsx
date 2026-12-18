import React, { useEffect, useRef, useState, useLayoutEffect } from "react";
import SmoothScroll from "./SmoothScroll";
import Header from "./Header";
import Container from "../../pages/Container";
import VideoPresentation from "./VideoPresentation";
import Wrapper from "../../pages/Wrapper";
import ContainerWrapper from "./ContainerWrapper";
import client from "@/app/lib/sanity/client";
import { groq } from "next-sanity";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FooterDialog from "./DialogFooter";
import { toast } from "react-hot-toast";
import gsap from "gsap";
import { runConfetti } from "./CommonForms";
import { useDispatch } from "react-redux";
import { setCardDetails } from "../../../state/lib";
gsap.registerPlugin(ScrollTrigger);

const fetchProductDetailsQuery = groq`*[_type=='projects'][0]`;
const fetchCardDetailsQuery = groq`*[_type=='experience'][0]`;

const DefaultPage = () => {
  const [open, setOpen] = useState(false);
  const container = useRef();
  const finishPage = useRef();
  const [projectDetails, setProjectDetails] = useState();
  const section = useRef();
  const containerHeading = useRef();
  const [openDialog, setOpenDialog] = useState(false);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const dispatch = useDispatch();

  const fontLoaded = async () => {
    await document.fonts.ready.then(() => {
      setTimeout(() => {
        setFontsLoaded(true);
      }, 2200);
    });
  };

  const fetchProjectDetails = async () => {
    try {
      const response = await client.fetch(fetchProductDetailsQuery);
      setProjectDetails(response);
    } catch (error) {
      console.error("Error fetching...", error);
    }
  };

  useEffect(() => {
    fetchProjectDetails();
  }, []);

  useEffect(() => {
    fontLoaded();
  }, []);

  const containerRef = container.current;

  useLayoutEffect(() => {
    if (!containerRef) return;

    const containerWidth =
      containerHeading?.current.getBoundingClientRect().width;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container.current,
        start: "bottom bottom",
        onEnter: () => {
          if (!finishPage.current) {
            runConfetti();
            toast.success(
              "Make your dream come to reality with the right software. Application is still in development more to come 😂",
              { duration: 10000 }
            );
            setTimeout(() => {
              setOpenDialog(!openDialog);
            }, 1200);
            finishPage.current = true;
          }
        },
      });

      gsap.to(containerHeading.current, {
        x: -containerWidth,
        ease: "power.out",
        duration: 5,
        scrollTrigger: {
          trigger: section.current,
          start: "top center",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, [containerRef]);

  const fetchCardDetails = async () => {
    try {
      const response = await client.fetch(fetchCardDetailsQuery);
      dispatch(setCardDetails(response));
    } catch (error) {
      console.error(error, "Error fetching card details...");
    }
  };

  useEffect(() => {
    fetchCardDetails();
  }, []);

  return (
    <SmoothScroll>
      <div
        ref={container}
        className={`${fontsLoaded ? "opacity-100" : "opacity-0"} bg-gray-100 duration-300 transition-all overflow-hidden md:grid gap-2 grid-cols-2`}
      >
        <div>
          <div>
            <Header open={open} setOpen={setOpen} />
          </div>
          <Container />
          <div
            ref={section}
            className="relative h-screen max-h-screen overflow-hidden "
          >
            <div className="h-full bg-red-500 absolute sxs:top-[25%] sm:top-[50%]">
              <h1
                ref={containerHeading}
                className="w-[500vw] sxs:text-[clamp(40px,15vw,50px)] text-nowrap upper uppercase"
              >
                Get the best plugins and presets to upscale your music.
              </h1>
              <h2 className="heading-small my-8 px-4 sm:w-[600px] sxs:bg-white ">
                Level up your music and 3D art with next-gen tools. From amazing
                stock plugins and addons designed by creators for creators.
              </h2>
            </div>
          </div>
          <Wrapper />
        </div>

        <div className="md:block sxs:hidden relative">
          <ContainerWrapper />
        </div>

        <VideoPresentation />

        <FooterDialog
          open={openDialog}
          setOpen={setOpenDialog}
          setOpenContact={setOpen}
        />
      </div>
    </SmoothScroll>
  );
};

export default DefaultPage;
