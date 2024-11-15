"use client";
import { getLastFourReviews, searchReviews } from "@/actions/db/getRecenze";
import { BentoCard } from "@/app/components/BentoCard";
import { CategoryDropdown } from "@/app/components/categories/CategoryDropdown";
import { Gradient } from "@/app/components/Gradient";
import { ModalAdding } from "@/app/components/home/create/ModalAdding";
import { Container } from "@/app/components/layout/Container";
import { Footer } from "@/app/components/layout/Footer";
import { Navbar } from "@/app/components/layout/Navbar";
import { LinkedAvatars } from "@/app/components/LinkedAvatars";
import { LogoCluster } from "@/app/components/LogoCluster";
import { LogoTimeline } from "@/app/components/LogoTimeline";
import { Map } from "@/app/components/Map";
import { SearchingSection } from "@/app/components/SearchingSection";
import { Subheading } from "@/app/components/Text";
import { useI18n } from "@/locales/client";
import { handleSetDataReviews } from "@/store/features/createRecenze/createRecenzeSlice";
import {
  handleOpenModal,
  handleTemplateModal,
} from "@/store/features/modal/modalSlice";
import {
  handleChangeSearchingValue,
  handleSetIsSearching,
  handleSetSearchSectionTitles,
} from "@/store/features/searching/searchingSlice";
import { Button } from "@headlessui/react";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";
import { Heading } from "@radix-ui/themes";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

function Hero() {
  const t = useI18n();
  const dispatch = useDispatch();
  const searchingValue = useSelector((state) => state.searching.searchingValue);
  const category = useSelector((state) => state.category.active);

  const handleSearch = (e) => {
    dispatch(handleChangeSearchingValue(e.target.value));
    dispatch(handleSetIsSearching(true));
  };

  const getProducts = () => {
    searchReviews(searchingValue, category).then((res) => {
      dispatch(handleSetDataReviews(res));
    });
  };

  useEffect(() => {
    if (searchingValue === "") {
      dispatch(handleSetSearchSectionTitles("last"));

      getLastFourReviews(category)
        .then((res) => {
          dispatch(handleSetDataReviews(res));
        })
        .catch((e) => {
          dispatch(handleSetDataReviews([]));
        });
    }
  }, [searchingValue, category]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(handleSetSearchSectionTitles("search"));
    getProducts();
  };

  const handleOpenAddingModal = () => {
    dispatch(
      handleTemplateModal(() => (
        <div className=" w-2/3 ">
          <ModalAdding />
        </div>
      ))
    );
    dispatch(handleOpenModal(true));
  };

  return (
    <div className="relative">
      <Gradient className="absolute inset-2 bottom-0 rounded-3xl ring-1 ring-inset ring-black/5" />
      <Container className="relative">
        <Navbar
          banner={
            <div className="  font-bold tracking-tight text-amber-800">
              {t("logo.recenze")}
              <span className="text-black">{t("logo.lomka")}</span>
              {t("logo.ie")}
            </div>
          }
        />
        <div className="pb-8 pt-16 sm:pb-16 sm:pt-24 md:pb-28 md:pt-32">
          <h1 className="font-display text-balance text-4xl/[0.9] font-medium tracking-tight text-gray-950 md:text-8xl/[0.8] lg:text-9xl/[0.8]">
            {t("home.displaytitle")}
          </h1>
          <p className="mt-8 max-w-lg text-lg/7 font-medium text-gray-950/75 sm:text-2xl/8">
            {t("home.topSubTitle")}
          </p>
          <div className="flex flex-col gap-4">
            <div className="mt-12 flex flex-col gap-x-6 gap-y-4 sm:flex-row">
              <form
                onSubmit={handleSubmit}
                className=" flex flex-row max-w-md gap-x-4"
              >
                <input
                  id="search"
                  name="search"
                  type="text"
                  value={searchingValue}
                  onChange={(e) => handleSearch(e)}
                  required
                  placeholder="Search"
                  className="placeholder:text-white min-w-0 flex-auto rounded-md border-0 bg-amber-950/25 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-white sm:text-sm/6"
                />
                <Button
                  type="submit"
                  className="flex-none rounded-md bg-amber-950 px-3.5 py-2.5 text-sm font-semibold text-amber-100 shadow-sm hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-w-[105px]"
                >
                  Search
                </Button>
              </form>
            </div>
            <Button
              type="button"
              className="max-w-xs flex-none rounded-md bg-amber-950 px-3.5 py-2.5 text-sm font-semibold text-amber-100 shadow-sm hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              onClick={handleOpenAddingModal}
            >
              {t("create.add")}
            </Button>
          </div>
        </div>
        <div className="flex justify-end pb-4 md:pb-8">
          <CategoryDropdown />
        </div>
      </Container>
    </div>
  );
}

function BentoSection() {
  return (
    <Container>
      <Subheading>Sales</Subheading>
      <Heading as="h3" className="mt-2 max-w-3xl">
        Know more about your customers than they do.
      </Heading>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6 lg:grid-rows-2">
        <BentoCard
          eyebrow="Insight"
          title="Get perfect clarity"
          description="Radiant uses social engineering to build a detailed financial picture of your leads. Know their budget, compensation package, social security number, and more."
          graphic={
            <div className="h-80 bg-[url(/screenshots/profile.png)] bg-[size:1000px_560px] bg-[left_-109px_top_-112px] bg-no-repeat" />
          }
          fade={["bottom"]}
          className="max-lg:rounded-t-4xl lg:col-span-3 lg:rounded-tl-4xl"
        />
        <BentoCard
          eyebrow="Analysis"
          title="Undercut your competitors"
          description="With our advanced data mining, you’ll know which companies your leads are talking to and exactly how much they’re being charged."
          graphic={
            <div className="absolute inset-0 bg-[url(/screenshots/competitors.png)] bg-[size:1100px_650px] bg-[left_-38px_top_-73px] bg-no-repeat" />
          }
          fade={["bottom"]}
          className="lg:col-span-3 lg:rounded-tr-4xl"
        />
        <BentoCard
          eyebrow="Speed"
          title="Built for power users"
          description="It’s never been faster to cold email your entire contact list using our streamlined keyboard shortcuts."
          graphic={
            <div className="flex size-full pl-10 pt-10">
              <ExclamationCircleIcon className="size-6" />
            </div>
          }
          className="lg:col-span-2 lg:rounded-bl-4xl"
        />
        <BentoCard
          eyebrow="Source"
          title="Get the furthest reach"
          description="Bypass those inconvenient privacy laws to source leads from the most unexpected places."
          graphic={<LogoCluster />}
          className="lg:col-span-2"
        />
        <BentoCard
          eyebrow="Limitless"
          title="Sell globally"
          description="Radiant helps you sell in locations currently under international embargo."
          graphic={<Map />}
          className="max-lg:rounded-b-4xl lg:col-span-2 lg:rounded-br-4xl"
        />
      </div>
    </Container>
  );
}

function DarkBentoSection() {
  return (
    <div className="mx-2 mt-2 rounded-4xl bg-gray-900 py-32">
      <Container>
        <Subheading dark>Outreach</Subheading>
        <Heading as="h3" dark className="mt-2 max-w-3xl">
          Customer outreach has never been easier.
        </Heading>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6 lg:grid-rows-2">
          <BentoCard
            dark
            eyebrow="Networking"
            title="Sell at the speed of light"
            description="Our RadiantAI chat assistants analyze the sentiment of your conversations in real time, ensuring you're always one step ahead."
            graphic={
              <div className="h-80 bg-[url(/screenshots/networking.png)] bg-[size:851px_344px] bg-no-repeat" />
            }
            fade={["top"]}
            className="max-lg:rounded-t-4xl lg:col-span-4 lg:rounded-tl-4xl"
          />
          <BentoCard
            dark
            eyebrow="Integrations"
            title="Meet leads where they are"
            description="With thousands of integrations, no one will be able to escape your cold outreach."
            graphic={<LogoTimeline />}
            // `!overflow-visible` is needed to work around a Chrome bug that disables the mask on the graphic.
            className="z-10 !overflow-visible lg:col-span-2 lg:rounded-tr-4xl"
          />
          <BentoCard
            dark
            eyebrow="Meetings"
            title="Smart call scheduling"
            description="Automatically insert intro calls into your leads' calendars without their consent."
            graphic={<LinkedAvatars />}
            className="lg:col-span-2 lg:rounded-bl-4xl"
          />
          <BentoCard
            dark
            eyebrow="Engagement"
            title="Become a thought leader"
            description="RadiantAI automatically writes LinkedIn posts that relate current events to B2B sales, helping you build a reputation as a thought leader."
            graphic={
              <div className="h-80 bg-[url(/screenshots/engagement.png)] bg-[size:851px_344px] bg-no-repeat" />
            }
            fade={["top"]}
            className="max-lg:rounded-b-4xl lg:col-span-4 lg:rounded-br-4xl"
          />
        </div>
      </Container>
    </div>
  );
}

const page = () => {
  return (
    <div className="overflow-hidden">
      <Hero />
      <main>
        <SearchingSection />
        {/* <div className="bg-gradient-to-b from-white from-50% to-gray-100 py-32">
            <BentoSection />
          </div>
          <DarkBentoSection /> */}
      </main>
      <Footer />
    </div>
  );
};
export default page;
