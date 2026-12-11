import { BookOpen, Building2, Gauge, PlayCircle } from "lucide-react";
import { motion } from "framer-motion";
import TopicDetail from "../TopicDetail";
import { interviewTopics } from "../../../data/interviewTopics";
import ArraysTheorySection from "./ArraysTheorySection";
import SyntaxSection from "../sections/SyntaxSection";
import ExamplesSection from "../sections/ExamplesSection";
import QuestionsSection from "../sections/QuestionsSection";
import { arraysContent } from "../../../topicContent/arraysContent";
import CodingProblem from "../sections/CodingProblem";
import ConceptsSection from "../sections/ConceptsSection";

const Arrays = () => {
  const topic = interviewTopics.find((t) => t.id === "arrays");

  return (
    <div className="space-y-10">
      <TopicDetail topic={topic} />
      {/* Sections */}
      <ArraysTheorySection theory={arraysContent.theory} />
      <SyntaxSection syntax={arraysContent.syntax} />
      <ExamplesSection examples={arraysContent.examples} />
       <ConceptsSection interviewConcepts={arraysContent.interviewConcepts} />
      <CodingProblem questions={arraysContent.questions} />
      <QuestionsSection qaList={arraysContent.interviewQA} />

    </div>
  );
};

export default Arrays;
