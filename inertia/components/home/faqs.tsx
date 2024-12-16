import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: "How does Myfitnessbuddy's AI food recognition work?",
    answer: "Myfitnessbuddy uses advanced machine learning algorithms to analyze photos of your meals. Simply take a picture, and our AI will identify the foods, estimate portions, and provide detailed nutritional information."
  },
  {
    question: "Can I customize my nutrition goals?",
    answer: "Myfitnessbuddy allows you to set personalized goals based on your dietary preferences, health conditions, and fitness objectives. Our AI assistant will help you stay on track and make adjustments as needed."
  },
  {
    question: "Is my data secure and private?",
    answer: "We take your privacy seriously. All your data is encrypted and stored securely. We never share your personal information with third parties without your explicit consent."
  },
  {
    question: "Can I use Myfitnessbuddy if I have dietary restrictions?",
    answer: "Yes! Myfitnessbuddy caters to various dietary needs, including vegetarian, vegan, gluten-free, and more. You can set your dietary preferences, and our AI will provide suitable recommendations and alternatives."
  },
  {
    question: "How accurate is the calorie and nutrient tracking?",
    answer: "Myfitnessbuddy's AI-powered recognition system is highly accurate and continuously improving. For packaged foods, you can also scan barcodes for precise nutritional information. You can always manually adjust entries if needed."
  }
];

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full">
      {faqItems.map((item, index) => (
        <div key={index} className="border-b border-gray-200">
          <button
            className="flex w-full justify-between items-center py-4 px-6 text-left text-[#0d2137] hover:text-[#2e77ae] focus:outline-none"
            onClick={() => toggleAccordion(index)}
          >
            <span className="font-medium">{item.question}</span>
            <ChevronDown
              className={`w-5 h-5 transition-transform ${
                openIndex === index ? 'transform rotate-180' : ''
              }`}
            />
          </button>
          {openIndex === index && (
            <div className="px-6 pb-4 text-gray-500">
              <p>{item.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

