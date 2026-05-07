import { Bot, UserRound } from "lucide-react";

const ChatMessage = ({ role, text, sources = [] }) => {
  const isUser = role === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser ? (
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary to-violetai text-white">
          <Bot className="h-5 w-5" aria-hidden="true" />
        </div>
      ) : null}

      <div
        className={[
          "max-w-[min(780px,85%)] rounded-lg px-4 py-3 shadow-sm",
          isUser ? "bg-primary text-white" : "border border-slate-200 bg-white text-slate-800"
        ].join(" ")}
      >
        <p className="whitespace-pre-line text-sm leading-6">{text}</p>
        {!isUser && sources.length ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {sources.map((source) => (
              <span
                key={source}
                className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-primary"
              >
                {source}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      {isUser ? (
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-slate-900 text-white">
          <UserRound className="h-5 w-5" aria-hidden="true" />
        </div>
      ) : null}
    </div>
  );
};

export default ChatMessage;
