"use client";

import { useState } from "react";
import WelcomeScreen from "@/components/WelcomeScreen";
import QuestionScreen from "@/components/QuestionScreen";

export default function Home() {
  const [started, setStarted] = useState(false);

  if (started) {
    return <QuestionScreen />;
  }

  return <WelcomeScreen onStart={() => setStarted(true)} />;
}
