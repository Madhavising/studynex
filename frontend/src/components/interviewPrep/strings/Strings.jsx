import React from "react";
import TopicDetail from "../TopicDetail";
import { interviewTopics } from "../../../data/interviewTopics";
import StringsTheorySection from "./StringsTheorySection";
import { stringsContent } from "../../../topicContent/stringsContent";
import SyntaxSection from "../sections/SyntaxSection";
import ExamplesSection from "../sections/ExamplesSection";
import ConceptsSection from "../sections/ConceptsSection";
import CodingProblem from "../sections/CodingProblem";
import QuestionsSection from "../sections/QuestionsSection";

const Strings = () => {
  const topic = interviewTopics.find((t) => t.id === "strings");


  return (
    <div className="space-y-10">
      <TopicDetail topic={topic} />
      {/* Sections */}
      <StringsTheorySection theory={stringsContent.theory} />
      <SyntaxSection syntax={stringsContent.syntax} />
      <ExamplesSection examples={stringsContent.examples} />
       <ConceptsSection interviewConcepts={stringsContent.interviewConcepts} />
      <CodingProblem questions={stringsContent.questions} />
      <QuestionsSection qaList={stringsContent.interviewQA} />
    </div>
  );
};

export default Strings;
