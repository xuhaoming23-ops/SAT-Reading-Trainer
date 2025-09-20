import React, { useState, useEffect, useRef } from 'react';
import { Message, MessageSender } from '../types';
import { getAiResponse } from '../services/geminiService';
import ChatMessage from './ChatMessage';
import LoadingSpinner from './LoadingSpinner';

const GREETING_MESSAGE: Message = {
    id: 'ai-initial-greeting',
    sender: MessageSender.AI,
    text: `你好！我是你的专属SAT阅读辅导老师Gemini。很高兴能帮助你提高SAT阅读成绩。

为了能最好地帮助你，请把你在练习中做错的题目发给我。你可以直接把题目截图发给我，或者复制粘贴以下信息：
1.  **文章段落** (Passage)
2.  **问题** (Question)
3.  **所有选项** (Options)
4.  **你选的错误答案** (Your incorrect answer)
5.  **正确的答案** (The correct answer)

我会帮你分析为什么你的答案是错的，为什么正确答案是正确的，并指出你的思维误区。让我们一起加油，攻克SAT阅读吧！`
};

const TutorScreen: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([GREETING_MESSAGE]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [image, setImage] = useState<{ file: File; preview: string } | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage({ file, preview: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!userInput.trim() && !image) || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: MessageSender.USER,
      text: userInput,
      imageUrl: image?.preview,
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setUserInput('');
    setImage(null);
    setIsLoading(true);

    const aiResponseText = await getAiResponse(newMessages);

    const aiMessage: Message = {
      id: `ai-${Date.now()}`,
      sender: MessageSender.AI,
      text: aiResponseText
    };

    setMessages(prev => [...prev, aiMessage]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-screen bg-slate-100">
      <header className="bg-white shadow-md p-4 flex items-center justify-center z-10 relative">
        <h1 className="text-xl font-bold text-slate-800">SAT Reading Trainer</h1>
      </header>
      
      <main ref={chatContainerRef} className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {isLoading && (
             <div className="flex justify-start my-4">
               <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">G</div>
                <div className="ml-3 bg-slate-200 p-4 rounded-2xl rounded-bl-none">
                    <LoadingSpinner />
                </div>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white p-4 border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          {image && (
            <div className="relative mb-2 w-28 h-28">
              <img src={image.preview} alt="Upload preview" className="rounded-lg h-full w-full object-cover" />
              <button 
                onClick={() => setImage(null)} 
                className="absolute -top-2 -right-2 bg-slate-700 text-white rounded-full p-1 leading-none hover:bg-slate-900"
                aria-label="Remove image"
              >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
              </button>
            </div>
          )}
          <form onSubmit={handleSendMessage} className="flex items-start gap-3">
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageChange} 
              accept="image/*" 
              className="hidden" 
            />
            <button 
              type="button" 
              onClick={() => fileInputRef.current?.click()} 
              disabled={isLoading} 
              className="p-3 text-slate-500 hover:text-indigo-600 hover:bg-slate-100 rounded-lg disabled:opacity-50 transition-colors"
              aria-label="Attach image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button>
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Paste the SAT passage and question here, or upload an image..."
              className="flex-1 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition resize-none"
              rows={3}
              disabled={isLoading}
              onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage(e);
                  }
              }}
            />
            <button type="submit" disabled={isLoading || (!userInput.trim() && !image)} className="bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-300 transition-colors self-stretch flex items-center">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
          </form>
        </div>
      </footer>
    </div>
  );
};

export default TutorScreen;
