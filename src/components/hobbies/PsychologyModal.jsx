import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { PSYCHOLOGY_INTRO, PSYCHOLOGY_TOPICS } from './hobbiesData';

export default function PsychologyModal() {
  const [activeTopicId, setActiveTopicId] = useState(PSYCHOLOGY_TOPICS[0].id);
  const activeTopic =
    PSYCHOLOGY_TOPICS.find((t) => t.id === activeTopicId) || PSYCHOLOGY_TOPICS[0];

  return (
    <div className="hobby-detail-body psych-panel">
      <div className="psych-reading-card">
        <h4 className="psych-heading">Why Do People Think, Feel &amp; Behave the Way They Do?</h4>
        <p className="psych-intro">{PSYCHOLOGY_INTRO}</p>
      </div>

      <div className="psych-topics-label">Explore a topic to see how it plays out in real life:</div>
      <div className="psych-chips" role="tablist" aria-label="Psychology topics">
        {PSYCHOLOGY_TOPICS.map((topic) => {
          const isSelected = topic.id === activeTopic.id;
          return (
            <button
              key={topic.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`psych-chip ${isSelected ? 'active' : ''}`}
              onClick={() => setActiveTopicId(topic.id)}
            >
              {topic.title}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTopic.id}
          className="psych-detail-card"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
        >
          <div className="psych-detail-title">
            <Sparkles size={16} color="#0a78f5" />
            <span>{activeTopic.title}</span>
          </div>
          <p className="psych-detail-summary">{activeTopic.summary}</p>
          <div className="psych-example-box">
            <strong>Real-Life Example</strong>
            <p>{activeTopic.example}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
