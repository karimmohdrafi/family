import React, { useEffect, useState } from "react";

// INTRO PAGES
import IntroPage1 from "./pages/IntroPage1/IntroPage1";
import IntroPage2 from "./pages/IntroPage2/IntroPage2";
import IntroPage3 from "./pages/IntroPage3/IntroPage3";
import IntroPage4 from "./pages/IntroPage4/IntroPage4";
import IntroPage5 from "./pages/IntroPage5/IntroPage5";
import IntroPage6 from "./pages/IntroPage6/IntroPage6";
import IntroPage7 from "./pages/IntroPage7/IntroPage7";

// STAR UNIVERSE
import StarUniverse from "./pages/StarUniverse/StarUniverse";

// OTHER PAGES
import BirthdayPortal from "./pages/BirthdayPortal/BirthdayPortal";
import BirthdayCountdown from "./pages/BirthdayCountdown/BirthdayCountdown";
import Hype from "./pages/Hype/Hype";
import First from "./pages/First/First";
import Welcome from "./pages/Welcome/Welcome";
import BirthdayWelcome from "./pages/BirthdayWelcome/BirthdayWelcome";
import World from "./pages/World/World";
import LittleThings from "./pages/LittleThings/LittleThings";
import FlowerGarden from "./pages/FlowerGarden/FlowerGarden";
import JathakamIntro from "./pages/JathakamIntro/JathakamIntro";
import Step16 from "./pages/Step16/Step16";
import MemoryPuzzle from "./pages/MemoryPuzzle/MemoryPuzzle";
import FirstMemory from "./pages/FirstMemory/FirstMemory";
import HeartLetter from "./pages/HeartLetter/HeartLetter";
import BeautifulTimeline from "./pages/BeautifulTimeline/BeautifulTimeline";
import GiftThatWaits from "./pages/GiftThatWaits/GiftThatWaits";
import BirthdayWishStar from "./pages/BirthdayWishStar/BirthdayWishStar";
import Sparsh from "./pages/Sparsh/Sparsh";
import FinalLoveNote from "./pages/FinalLoveNote/FinalLoveNote";

// NEW PAGES
import MyGift from "./pages/MyGift/MyGift";
import PhotoMemories from "./pages/PhotoMemories/PhotoMemories";

import "./App.css";

function App() {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    setCurrentStep((previousStep) =>
      Math.min(previousStep + 1, pages.length - 1)
    );
  };

  const pages = [
    // 1
    <IntroPage1
      key="intro1"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 2
    <BirthdayPortal
      key="birthdayportal"
      onUnlock={nextStep}
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 3
    <BirthdayCountdown
      key="countdown"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 4
    <Hype
      key="hype"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 5
    <First
      key="first"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 6
    // <IntroPage2
    //   key="intro2-first"
    //   onNext={nextStep}
    //   onContinue={nextStep}
    // />,

    // 7
    <Welcome
      key="welcome"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 8
    <BirthdayWelcome
      key="birthdaywelcome"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 9 - WORLD PAGE AFTER BIRTHDAY WELCOME
    <World
      key="world"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 10
    <LittleThings
      key="littlethings"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 11
    <FlowerGarden
      key="flowergarden"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 12
    <JathakamIntro
      key="jathakamintro"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 13
    <IntroPage3
      key="intro3"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 14
    <Step16
      key="step16-1"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 15
    // <MemoryPuzzle
    //   key="memorypuzzle"
    //   onNext={nextStep}
    //   onContinue={nextStep}
    // />,

    // 16
    // <FirstMemory
    //   key="firstmemory"
    //   onNext={nextStep}
    //   onContinue={nextStep}
    // />,

    // 17
    // <HeartLetter
    //   key="heartletter"
    //   onNext={nextStep}
    //   onContinue={nextStep}
    // />,

    // 18
    // <Step16
    //   key="step16-2"
    //   onNext={nextStep}
    //   onContinue={nextStep}
    // />,

    // 19
    <BeautifulTimeline
      key="beautifultimeline"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 20
    <Step16
      key="step16-3"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 21
    <IntroPage6
      key="intro6"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 22
    <IntroPage7
      key="intro7"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 23
    <GiftThatWaits
      key="giftthatwaits"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 24
    <MyGift
      key="mygift"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 25
    <PhotoMemories
      key="photomemories"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 26
    <IntroPage4
      key="intro4"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 27
    <BirthdayWishStar
      key="birthdaywishstar"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 28 - INTRO PAGE 5
    <IntroPage5
      key="intro5"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 29 - STAR UNIVERSE AFTER INTRO PAGE 5
    // <StarUniverse
    //   key="staruniverse-after-intro5"
    //   onNext={nextStep}
    //   onContinue={nextStep}
    // />,

    // 30 - INTRO PAGE 2 AFTER STAR UNIVERSE
    <IntroPage2
      key="intro2-after-staruniverse"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 31 - SPARSH PAGE AFTER INTRO PAGE 2
    <Sparsh
      key="sparsh"
      onNext={nextStep}
      onContinue={nextStep}
    />,

    // 32 - FINAL PAGE
    // <FinalLoveNote
    //   key="finallovenote"
    //   onNext={nextStep}
    //   onContinue={nextStep}
    // />,
  ];

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [currentStep]);

  return (
    <div className="app">
      <div className="page-wrapper" key={currentStep}>
        {pages[currentStep]}
      </div>
    </div>
  );
}

export default App;