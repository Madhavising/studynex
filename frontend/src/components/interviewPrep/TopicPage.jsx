import { useParams } from "react-router-dom";
import { interviewTopics } from "../../data/interviewTopics";
import { topicComponentMap } from "../../data/topicComponentMap";
import TopicLayout from "./TopicLayout";

const TopicPage = () => {
  const { topicId } = useParams();

  const topic = interviewTopics.find(t => t.id === topicId);
  const TopicComponent = topicComponentMap[topicId];

  if (!topic || !TopicComponent) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <h1 className="text-xl">Topic Not Found</h1>
      </div>
    );
  }

  return (
    <TopicLayout>
      <TopicComponent />
    </TopicLayout>
  );
};

export default TopicPage;
