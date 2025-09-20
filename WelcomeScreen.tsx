
import React from 'react';
import { Subject } from '../types';

interface WelcomeScreenProps {
  onSelectSubject: (subject: Subject) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onSelectSubject }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
      <div className="text-center p-8">
        <h1 className="text-5xl font-bold text-slate-800 mb-2">
          Welcome to Gemini SAT Tutor
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Your personal AI-powered tutor to help you ace the SAT. Choose a subject below to start practicing with tailored questions and instant feedback.
        </p>
      </div>
      <div className="flex flex-col md:flex-row gap-8 mt-8">
        <SubjectCard
          subject={Subject.MATH}
          description="Sharpen your skills with algebra, geometry, and data analysis problems."
          icon={MathIcon}
          onClick={() => onSelectSubject(Subject.MATH)}
        />
        <SubjectCard
          subject={Subject.READING_WRITING}
          description="Improve your comprehension, grammar, and vocabulary-in-context."
          icon={BookIcon}
          onClick={() => onSelectSubject(Subject.READING_WRITING)}
        />
      </div>
    </div>
  );
};

interface SubjectCardProps {
    subject: Subject;
    description: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    onClick: () => void;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ subject, description, icon: Icon, onClick }) => {
    return (
        <button
            onClick={onClick}
            className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 w-80 text-left hover:-translate-y-2 border border-slate-100"
        >
            <div className="bg-indigo-100 text-indigo-600 rounded-lg p-3 w-max mb-4">
                <Icon className="w-8 h-8"/>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">{subject}</h2>
            <p className="text-slate-500 mb-4">{description}</p>
            <span className="font-semibold text-indigo-600 group-hover:underline">
                Start Practicing &rarr;
            </span>
        </button>
    );
};


const MathIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 011-1h1a2 2 0 100-4H7a1 1 0 01-1-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
    </svg>
);


const BookIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
);


export default WelcomeScreen;
