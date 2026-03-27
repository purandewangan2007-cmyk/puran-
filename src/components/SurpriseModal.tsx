import React, { useState, useEffect } from "react";

interface SurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SurpriseModal: React.FC<SurpriseModalProps> = ({ isOpen, onClose }) => {
  const [sparkles, setSparkles] = useState<
    Array<{ id: number; x: number; y: number; delay: number }>
  >([]);
  const [showLetter, setShowLetter] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Create sparkles
      const sparklesData = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2,
      }));
      setSparkles(sparklesData);

      // Show letter after sparkles animation
      setTimeout(() => setShowLetter(true), 1000);
    } else {
      setShowLetter(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="surprise-modal-overlay" onClick={onClose}>
      <div className="surprise-modal" onClick={(e) => e.stopPropagation()}>
        {/* Sparkles Animation */}
        <div className="modal-sparkles">
          {sparkles.map((sparkle) => (
            <div
              key={sparkle.id}
              className="modal-sparkle"
              style={{
                left: `${sparkle.x}%`,
                top: `${sparkle.y}%`,
                animationDelay: `${sparkle.delay}s`,
              }}
            >
              ✨
            </div>
          ))}
        </div>

        {/* Handwritten Love Letter */}
        <div className={`handwritten-letter ${showLetter ? "show" : ""}`}>
          <div className="letter-paper">
            <div className="letter-header">
              <h2 className="handwritten-title">My Dearest Love</h2>
            </div>
            <div className="handwritten-content">
              <p className="handwritten-line">
                Today has become even more special for me than it already is for you......
              </p>
              <p className="handwritten-line">
                Ever since I mwe you,  the day I saw you become tha best day of my life... I just kept looking at you- and even though, you settled in my eyes from that very moment......
              
              </p>
              <p className="handwritten-line">
                Tha effort you are putting in   Even God is watching it... I pray to god that you become successful in Everything......
              </p>
              <p className="handwritten-line">
                 I wont say filmy dialogues but you can tell me any problem anytime and trust me.. i promise I wont brek that trust......
              </p>
              <p className="handwritten-line">
                May you always vstay HAPPY, may you get all the happiness, may all your dreams come true , and may today be the best day ever for you, YAMINI......
              </p>
              <div className="handwritten-signature">
                Forever yours,
                <br />
                <span className="signature-name">yamini ap ke liye </span>
              </div>
            </div>
          </div>
        </div>

        <button className="close-modal" onClick={onClose}>
          ×
        </button>
      </div>
    </div>
  );
};

export default SurpriseModal;
