import { Bot, Send, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ChatMessage from "../components/ChatMessage";
import Loader from "../components/Loader";
import { askTutor, getChatHistory } from "../services/chatService";

const prompts = [
  "Explain RAG in simple steps",
  "Why does RAG reduce hallucination?",
  "What is the difference between RAG and fine-tuning?",
  "Why is source grounding important?",
  "What is MCP-style memory?",
  "What should learning memory not store?",
  "How does IoT engagement score work?",
  "What should I do if engagement is low?",
  "How are weak topics detected?",
  "Which weak topic should I revise?",
  "How are uploaded documents used?",
  "How can AWS Kendra be added later?",
  "How can AWS Bedrock replace the mock tutor?"
];

const toMessages = (history) =>
  history.flatMap((item) => [
    {
      id: `${item._id}-question`,
      role: "user",
      text: item.question
    },
    {
      id: `${item._id}-answer`,
      role: "assistant",
      text: item.answer,
      sources: item.sources || []
    }
  ]);

const AITutor = () => {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    const loadHistory = async () => {
      const history = await getChatHistory();
      setMessages(toMessages(history));
      setIsLoading(false);
    };

    loadHistory();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const sendQuestion = async (nextQuestion = question) => {
    const trimmedQuestion = nextQuestion.trim();
    if (!trimmedQuestion || isSending) return;

    setQuestion("");
    setMessages((current) => [
      ...current,
      { id: `user-${Date.now()}`, role: "user", text: trimmedQuestion }
    ]);
    setIsSending(true);

    const answer = await askTutor(trimmedQuestion);

    setMessages((current) => [
      ...current,
      {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        text: answer.answer,
        sources: answer.sources || ["Knowledge Base Simulation"]
      }
    ]);
    setIsSending(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendQuestion();
  };

  if (isLoading) {
    return <Loader label="Loading tutor memory" />;
  }

  return (
    <div className="grid min-h-[calc(100vh-130px)] gap-6 xl:grid-cols-[1fr_340px]">
      <section className="surface flex min-h-[680px] flex-col overflow-hidden">
        <div className="border-b border-slate-100 bg-gradient-to-r from-blue-600 to-violetai p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-white/15">
              <Bot className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-black">AI Tutor</h2>
              <p className="text-sm text-blue-50">Step-by-step answers with RAG and memory simulation</p>
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto bg-slate-50 p-4 sm:p-6">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              role={message.role === "assistant" ? "assistant" : "user"}
              text={message.text}
              sources={message.sources}
            />
          ))}
          {isSending ? (
            <ChatMessage
              role="assistant"
              text="Thinking through your question with knowledge base simulation and memory context..."
            />
          ) : null}
          <div ref={bottomRef} />
        </div>

        <form onSubmit={handleSubmit} className="border-t border-slate-100 bg-white p-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <textarea
              className="input-field min-h-14 flex-1 resize-none"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask a doubt about RAG, MCP memory, IoT engagement, or your weak topics"
              rows={2}
            />
            <button type="submit" className="btn-primary sm:self-stretch" disabled={isSending}>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send
            </button>
          </div>
        </form>
      </section>

      <aside className="space-y-5">
        <div className="surface p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg border border-violet-100 bg-violet-50 p-3 text-violet-700">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-950">Example prompts</h2>
              <p className="text-sm text-slate-500">Use a prompt to start a focused tutor session</p>
            </div>
          </div>
          <div className="mt-5 max-h-[420px] space-y-3 overflow-y-auto pr-1">
            {prompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendQuestion(prompt)}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        <div className="surface p-5">
          <h2 className="text-lg font-black text-slate-950">Tutor context</h2>
          <div className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            <p>Responses mention when they are based on the knowledge base simulation.</p>
            <p>Previous chat turns are summarized as MCP-style learner memory.</p>
            <p>The answer format favors simple steps and a practical next action.</p>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default AITutor;
