import { BookOpen, Building2, Gauge, PlayCircle } from "lucide-react";
import { motion } from "framer-motion";
import TopicDetail from "../TopicDetail";
import { interviewTopics } from "../../../data/interviewTopics";

import SyntaxSection from "../sections/SyntaxSection";
import ExamplesSection from "../sections/ExamplesSection";
import QuestionsSection from "../sections/QuestionsSection";
import { linkedListContent } from "../../../topicContent/linkedListContent";
import CodingProblem from "../sections/CodingProblem";
import ConceptsSection from "../sections/ConceptsSection";
import LinkedListTheorySection from "./LinkedListTheorySection";

const LinkedList = () => {
  const topic = interviewTopics.find((t) => t.id === "linked-lists");

  return (
    <div className="space-y-10">
      <TopicDetail topic={topic} />
      {/* Sections */}
      <LinkedListTheorySection theory={linkedListContent.theory} />
      <SyntaxSection syntax={linkedListContent.syntax} />
      <ExamplesSection examples={linkedListContent.examples} />
      <ConceptsSection
        interviewConcepts={linkedListContent.interviewConcepts}
      />
      <CodingProblem questions={linkedListContent.questions} />
      <QuestionsSection qaList={linkedListContent.interviewQA} />
    </div>
  );
};

export default LinkedList;
