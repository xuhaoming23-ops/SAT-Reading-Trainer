import React from 'react';
import { Message, MessageSender } from '../types';

interface ChatMessageProps {
  message: Message;
}

const formatText = (text: string) => {
    const boldPattern = /\*\*(.*?)\*\*/g;
    const listPattern = /^\s*[\*\-]\s(.*)$/gm;

    let formattedText = text
        .replace(boldPattern, '<strong>$1</strong>')
        .replace(listPattern, '<li class="ml-4 list-disc">$1</li>');

    // Wrap list items in a <ul> if any exist
    if (formattedText.includes('<li')) {
        formattedText = `<ul>${formattedText.replace(/<\/li>\s*<li/g, '</li><li')}</ul>`.replace(/<\/li><ul>/g, '</li>').replace(/<\/ul>(\s*)<ul>/g, '$1');
    }

    return { __html: formattedText };
};


const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === MessageSender.USER;

  return (
    <div className={`flex items-start gap-3 my-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
          G
        </div>
      )}
      <div
        className={`max-w-xl p-4 rounded-2xl ${isUser ? 'bg-indigo-500 text-white rounded-br-none' : 'bg-slate-100 text-slate-800 rounded-bl-none'}`}
      >
        {message.imageUrl && (
            <img src={message.imageUrl} alt="User upload" className="mb-2 rounded-lg max-w-sm" />
        )}
        <p className="whitespace-pre-wrap leading-relaxed" dangerouslySetInnerHTML={formatText(message.text)}></p>
      </div>
       {isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-lg">
          You
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
