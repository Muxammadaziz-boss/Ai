import React, { useState, useEffect } from 'react';

interface AnimatedHeadingProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  initialDelay?: number; // default 200ms
  charDelay?: number; // default 30ms
  duration?: number; // default 500ms
}

export const AnimatedHeading: React.FC<AnimatedHeadingProps> = ({
  text,
  className = '',
  style = {},
  initialDelay = 200,
  charDelay = 30,
  duration = 500,
}) => {
  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStartAnimation(true);
    }, initialDelay);
    return () => clearTimeout(timer);
  }, [initialDelay]);

  const lines = text.split('\n');

  return (
    <h1 className={className} style={style}>
      {lines.map((line, lineIndex) => {
        const lineLength = line.length;
        const words = line.split(' ');
        let charCounter = 0;

        return (
          <span key={lineIndex} className="block">
            {words.map((word, wordIndex) => {
              const wordChars = word.split('');
              return (
                <span key={wordIndex} className="inline-block whitespace-nowrap">
                  {wordChars.map((char, charInWordIndex) => {
                    const charIndex = charCounter++;
                    const delay = (lineIndex * lineLength * charDelay) + (charIndex * charDelay);
                    return (
                      <span
                        key={charInWordIndex}
                        className="inline-block transition-all ease-out"
                        style={{
                          opacity: startAnimation ? 1 : 0,
                          transform: startAnimation ? 'translateX(0)' : 'translateX(-18px)',
                          transitionDuration: `${duration}ms`,
                          transitionDelay: `${delay}ms`,
                          transitionProperty: 'opacity, transform',
                        }}
                      >
                        {char}
                      </span>
                    );
                  })}
                  
                  {/* Space between words */}
                  {wordIndex < words.length - 1 && (() => {
                    const charIndex = charCounter++;
                    const delay = (lineIndex * lineLength * charDelay) + (charIndex * charDelay);
                    return (
                      <span
                        className="inline-block transition-all ease-out"
                        style={{
                          opacity: startAnimation ? 1 : 0,
                          transform: startAnimation ? 'translateX(0)' : 'translateX(-18px)',
                          transitionDuration: `${duration}ms`,
                          transitionDelay: `${delay}ms`,
                          transitionProperty: 'opacity, transform',
                        }}
                      >
                        {'\u00A0'}
                      </span>
                    );
                  })()}
                </span>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
};
