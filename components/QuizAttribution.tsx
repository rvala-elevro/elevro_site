"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { quizCampaign } from "@/lib/quiz-analytics";

// A campaign may land on a blog or the homepage before the visitor plays.
export default function QuizAttribution() {
  const search = useSearchParams();
  useEffect(() => { quizCampaign(); }, [search]);
  return null;
}
