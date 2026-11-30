import React from 'react';

const StudyTips = () => {
  const tips = [
    {
      title: "Active Recall Technique",
      description: "Instead of just reading, actively test yourself on the material. Try to recall information from memory without looking at your notes.",
      youtubeLink: "https://www.youtube.com/results?search_query=active+recall+study+technique",
      resources: ["Quiz yourself regularly", "Use flashcards", "Teach concepts to others"]
    },
    {
      title: "Pomodoro Technique",
      description: "Break your study time into 25-minute focused sessions followed by 5-minute breaks. This helps maintain concentration.",
      youtubeLink: "https://www.youtube.com/results?search_query=pomodoro+technique+study",
      resources: ["Use a timer app", "Take regular breaks", "Stay hydrated"]
    },
    {
      title: "Spaced Repetition",
      description: "Review material multiple times with increasing intervals between reviews. This improves long-term retention.",
      youtubeLink: "https://www.youtube.com/results?search_query=spaced+repetition+learning",
      resources: ["Review after 1 day", "Review after 3 days", "Review after 1 week"]
    },
    {
      title: "Mind Mapping",
      description: "Create visual diagrams to organize and connect concepts. This helps you see relationships between ideas.",
      youtubeLink: "https://www.youtube.com/results?search_query=mind+mapping+study+technique",
      resources: ["Use colors and images", "Connect related concepts", "Keep it simple"]
    },
    {
      title: "Practice Problem Solving",
      description: "For technical subjects, practice solving problems regularly. Focus on understanding the method, not just memorizing answers.",
      youtubeLink: "https://www.youtube.com/results?search_query=problem+solving+study+techniques",
      resources: ["Solve previous year papers", "Join study groups", "Explain solutions step-by-step"]
    },
    {
      title: "Time Management",
      description: "Create a study schedule that balances all subjects. Allocate more time to difficult topics.",
      youtubeLink: "https://www.youtube.com/results?search_query=time+management+for+students",
      resources: ["Use a planner", "Set specific goals", "Prioritize tasks"]
    }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">AI Study Tips & Resources</h2>
      <p className="text-gray-600 mb-6">
        Here are some proven study techniques and resources to help you excel in your academics.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {tips.map((tip, index) => (
          <div key={index} className="bg-blue-50 border border-blue-200 rounded-lg p-5 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-800 mb-2">{tip.title}</h3>
            <p className="text-gray-700 mb-3">{tip.description}</p>
            
            <div className="mb-3">
              <p className="text-sm font-medium text-gray-700 mb-1">Resources:</p>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                {tip.resources.map((resource, i) => (
                  <li key={i}>{resource}</li>
                ))}
              </ul>
            </div>

            <a
              href={tip.youtubeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium text-sm"
            >
              <span>Watch on YouTube</span>
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-5">
        <h3 className="text-lg font-semibold text-green-800 mb-2">💡 General Study Advice</h3>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Find a quiet, comfortable study space</li>
          <li>Minimize distractions (phone, social media)</li>
          <li>Stay consistent with your study schedule</li>
          <li>Get adequate sleep (7-8 hours)</li>
          <li>Take care of your physical and mental health</li>
          <li>Ask questions when you don't understand</li>
          <li>Review your notes regularly, not just before exams</li>
        </ul>
      </div>
    </div>
  );
};

export default StudyTips;

