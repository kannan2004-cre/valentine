import React, { useState, useEffect, useRef } from 'react';
import { Heart, CloudRain } from 'lucide-react';

export default function ValentineQuest() {
  const [stage, setStage] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);
  const [stage0Hearts, setStage0Hearts] = useState([]);
  const [letterVisible, setLetterVisible] = useState(false);
  const canvasRef = useRef(null);

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Floating particles system
  useEffect(() => {
    if (stage > 0) {
      const interval = setInterval(() => {
        setParticles(prev => {
          const newParticle = {
            id: Math.random(),
            x: Math.random() * 100,
            y: 110,
            size: 4 + Math.random() * 8,
            delay: Math.random() * 2,
            duration: 4 + Math.random() * 3,
            type: 'heart',
            color: '#c9a9a6'
          };
          return [...prev.slice(-30), newParticle];
        });
      }, 400);
      return () => clearInterval(interval);
    }
  }, [stage]);

  // Stage 0 floating hearts
  useEffect(() => {
    if (stage === 0) {
      const interval = setInterval(() => {
        setStage0Hearts(prev => {
          const newHeart = {
            id: Math.random(),
            x: Math.random() * 100,
            size: 20 + Math.random() * 30,
            delay: Math.random() * 1,
            duration: 6 + Math.random() * 4,
            opacity: 0.25 + Math.random() * 0.2
          };
          return [...prev.slice(-15), newHeart];
        });
      }, 800);
      return () => clearInterval(interval);
    }
  }, [stage]);

  // Canvas animation for stage 3
  useEffect(() => {
    if (stage === 3 && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const hearts = [];
      for (let i = 0; i < 100; i++) {
        hearts.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 30 + 10,
          speedY: Math.random() * 2 + 1,
          speedX: (Math.random() - 0.5) * 2,
          opacity: Math.random() * 0.5 + 0.3
        });
      }

      function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        hearts.forEach(heart => {
          ctx.save();
          ctx.globalAlpha = heart.opacity;
          ctx.fillStyle = '#b76e79';
          ctx.font = `${heart.size}px Arial`;
          ctx.fillText('💖', heart.x, heart.y);
          ctx.restore();

          heart.y -= heart.speedY;
          heart.x += heart.speedX;

          if (heart.y < -50) heart.y = canvas.height + 50;
          if (heart.x < -50) heart.x = canvas.width + 50;
          if (heart.x > canvas.width + 50) heart.x = -50;
        });

        requestAnimationFrame(animate);
      }
      animate();
    }
  }, [stage]);

  const handleStart = () => {
    setStage(1);
    setTimeout(() => setStage(2), 3000);
  };

  const handleYes = () => {
    setStage(3);
    setTimeout(() => setLetterVisible(true), 1000);
  };

  const handleNo = (e) => {
    const button = e.target.closest('button');
    
    // Add funny shake animation first
    button.style.animation = 'shake 0.3s ease-in-out';
    
    setTimeout(() => {
      const padding = 60; // Safe padding from edges
      const buttonWidth = button.offsetWidth;
      const buttonHeight = button.offsetHeight;
      
      const maxX = window.innerWidth - buttonWidth - padding;
      const maxY = window.innerHeight - buttonHeight - padding;
      
      // Random position with smooth easing
      const newX = padding + Math.random() * (maxX - padding);
      const newY = padding + Math.random() * (maxY - padding);
      
      button.style.position = 'fixed';
      button.style.left = `${newX}px`;
      button.style.top = `${newY}px`;
      button.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
      button.style.transform = `rotate(${Math.random() * 20 - 10}deg) scale(${0.9 + Math.random() * 0.2})`;
      button.style.animation = 'none';
      
      // Change button text randomly for fun
      const funnyTexts = [
        "Think again... 🤔",
        "Are you sure? 😢",
        "Please reconsider! 🥺",
        "Don't break my heart! 💔",
        "Maybe yes? 🙏",
        "Give us a chance! ✨"
      ];
      const randomText = funnyTexts[Math.floor(Math.random() * funnyTexts.length)];
      button.querySelector('span').textContent = randomText;
    }, 300);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Italiana&family=Cormorant+Garamond:wght@300;400;600&display=swap');
        
        @keyframes float-particle {
          0% {
            transform: translateY(0) rotate(0deg) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-120vh) rotate(360deg) scale(0.5);
            opacity: 0;
          }
        }
        
        @keyframes gradient-rotate {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes color-shift-smooth {
          0%, 100% { filter: none; }
          50% { filter: brightness(0.98); }
        }
        
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes float-hearts-stage0 {
          0% {
            transform: translateY(100vh) rotate(0deg) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
            transform: translateY(90vh) rotate(45deg) scale(1);
          }
          90% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-20vh) rotate(360deg) scale(0.5);
            opacity: 0;
          }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 4px 20px rgba(183, 110, 121, 0.2); }
          50% { box-shadow: 0 6px 28px rgba(183, 110, 121, 0.3); }
        }
        
        @keyframes letter-unfold {
          0% {
            transform: rotateX(-90deg);
            opacity: 0;
          }
          100% {
            transform: rotateX(0deg);
            opacity: 1;
          }
        }
        
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          25% { transform: translateX(-10px) rotate(-5deg); }
          75% { transform: translateX(10px) rotate(5deg); }
        }
        
        @keyframes stage-enter {
          0% {
            opacity: 0;
            transform: translateY(24px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .font-playfair { font-family: 'Playfair Display', serif; }
        .font-italiana { font-family: 'Italiana', serif; }
        .font-cormorant { font-family: 'Cormorant Garamond', serif; }
        
        .gradient-bg {
          background: linear-gradient(180deg, #fdf8f6 0%, #f8ebe9 50%, #f5e6e8 100%);
          background-size: 100% 400%;
          animation: gradient-rotate 25s ease-in-out infinite;
        }
        
        .gradient-text {
          color: #b76e79;
          -webkit-text-fill-color: #b76e79;
        }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(183, 110, 121, 0.15);
          box-shadow: 0 4px 24px rgba(183, 110, 121, 0.08);
        }
        
        .cursor-trail {
          pointer-events: none;
          position: fixed;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(183, 110, 121, 0.25), transparent);
          transition: transform 0.15s ease-out;
        }
        
        .letter-fold {
          transform-style: preserve-3d;
          transform-origin: center top;
        }
        
        .text-shadow-strong {
          text-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
        }
        
        .text-shadow-medium {
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
        }
        
        .floating { animation: float-gentle 3s ease-in-out infinite; }
        .pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
        .stage-enter {
          animation: stage-enter 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        
        @media (max-width: 768px) {
          .cursor-trail { display: none; }
        }
      `}</style>

      <div className="relative min-h-screen overflow-hidden gradient-bg">
        {/* Cursor trail effect */}
        <div 
          className="cursor-trail"
          style={{
            left: mousePos.x - 10,
            top: mousePos.y - 10,
            transform: 'scale(1.5)'
          }}
        />

        {/* Stage 0 floating hearts */}
        {stage === 0 && stage0Hearts.map(heart => (
          <div
            key={heart.id}
            className="fixed pointer-events-none"
            style={{
              left: `${heart.x}%`,
              bottom: '-10%',
              fontSize: `${heart.size}px`,
              opacity: heart.opacity,
              color: '#c9a9a6',
              animation: `float-hearts-stage0 ${heart.duration}s ease-in-out forwards`,
              animationDelay: `${heart.delay}s`,
              zIndex: 1
            }}
          >
            💕
          </div>
        ))}

        {/* Floating particles */}
        {particles.map(particle => (
          <div
            key={particle.id}
            className="fixed pointer-events-none"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animation: `float-particle ${particle.duration}s ease-in forwards`,
              animationDelay: `${particle.delay}s`,
              fontSize: `${particle.size}px`,
              color: particle.color,
              zIndex: 1
            }}
          >
            💕
          </div>
        ))}

        {/* Stage 0: Welcome Screen */}
        {stage === 0 && (
          <div className="relative z-10 flex items-center justify-center min-h-screen p-4 sm:p-8 stage-enter">
            <div className="text-center space-y-8 sm:space-y-12 max-w-4xl w-full">
              <div className="relative inline-block floating">
                <div className="relative flex justify-center items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <Heart className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 text-[#b76e79] animate-pulse opacity-80" fill="currentColor" style={{ animationDuration: '1.5s' }} />
                  <Heart className="w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 text-[#b76e79]" fill="currentColor" />
                  <Heart className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 text-[#b76e79] animate-pulse opacity-80" fill="currentColor" style={{ animationDuration: '1.5s', animationDelay: '0.5s' }} />
                </div>
              </div>
              
              <h1 className="font-italiana text-4xl sm:text-6xl md:text-8xl lg:text-9xl text-[#4a3f3d] tracking-wider relative text-shadow-strong px-4">
                For Anaswara
              </h1>
              
              <p className="font-cormorant text-lg sm:text-xl md:text-2xl lg:text-3xl text-[#5c4a47] text-shadow-medium italic max-w-2xl mx-auto leading-relaxed px-4">
                A special moment crafted just for you...
              </p>
              
              <button
                onClick={handleStart}
                className="group relative mt-8 sm:mt-12 px-8 sm:px-10 md:px-12 py-4 sm:py-5 md:py-6 font-cormorant text-xl sm:text-xl md:text-2xl text-white rounded-full overflow-hidden transition-all duration-500 hover:scale-105 pulse-glow"
                style={{
                  background: '#b76e79',
                  border: '1px solid rgba(183, 110, 121, 0.3)',
                  boxShadow: '0 4px 16px rgba(183, 110, 121, 0.2)'
                }}
              >
                <span className="relative z-10 flex items-center gap-2 sm:gap-3 font-semibold tracking-wide">
                  Open Your Heart <Heart className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" />
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Stage 1: Name Reveal */}
        {stage === 1 && (
          <div className="relative z-10 flex items-center justify-center min-h-screen p-4 sm:p-8 stage-enter">
            <div className="text-center space-y-8 sm:space-y-12 md:space-y-16">
              <div className="flex flex-wrap justify-center gap-1 sm:gap-2 md:gap-3">
                {['A', 'N', 'A', 'S', 'W', 'A', 'R', 'A'].map((letter, i) => (
                  <span
                    key={i}
                    className="font-playfair text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold gradient-text"
                    style={{
                      animation: `sparkle 0.6s ease-in-out ${i * 0.2}s both`
                    }}
                  >
                    {letter}
                  </span>
                ))}
              </div>
              
              <div className="flex justify-center gap-4 sm:gap-6">
                <Heart className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 text-[#b76e79] animate-bounce" fill="currentColor" />
              </div>
              
              <p className="font-cormorant text-2xl sm:text-3xl md:text-4xl text-[#5c4a47] text-shadow-medium italic px-4">
                You are extraordinary...
              </p>
            </div>
          </div>
        )}

        {/* Stage 2: The Question */}
        {stage === 2 && (
          <div className="relative z-10 flex items-center justify-center min-h-screen p-4 sm:p-6 md:p-8 stage-enter">
            <div className="text-center space-y-8 sm:space-y-10 md:space-y-12 max-w-4xl w-full">
              <div className="relative mb-6 sm:mb-8">
                <CloudRain className="relative w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto text-[#b76e79] floating" />
              </div>

              <div className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-12 lg:p-16 space-y-6 sm:space-y-8">
                <h2 className="font-playfair text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-[#4a3f3d] text-shadow-strong leading-tight">
                  Dearest
                  <span className="block mt-3 sm:mt-4 gradient-text text-4xl sm:text-5xl md:text-7xl lg:text-8xl">
                    Anaswara
                  </span>
                </h2>
                
                <div className="space-y-4 sm:space-y-5 md:space-y-6 font-cormorant text-base sm:text-lg md:text-xl lg:text-2xl text-[#5c4a47] text-shadow-medium leading-relaxed">
                  <p className="italic">
                    In a world full of ordinary moments, you are my extraordinary...
                  </p>
                  <p>
                    Your smile lights up my darkest days, your laughter is my favorite melody,
                    and your presence makes everything more beautiful.
                  </p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#4a3f3d] text-shadow-strong">
                    Will you be my Valentine? 💕
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center items-center pt-6 sm:pt-8">
                <button
                  onClick={handleYes}
                  className="group relative px-10 sm:px-12 md:px-16 py-4 sm:py-5 md:py-6 font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-white rounded-full overflow-hidden transition-all duration-500 hover:scale-105 pulse-glow w-full sm:w-auto"
                  style={{
                    background: '#b76e79',
                    boxShadow: '0 4px 20px rgba(183, 110, 121, 0.25)'
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-3 sm:gap-4">
                    Yes! Forever 💖
                    <Heart className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10" fill="currentColor" />
                  </span>
                </button>

                <button
                  onClick={handleNo}
                  className="relative px-8 sm:px-10 py-3 sm:py-4 font-cormorant text-lg sm:text-xl text-[#5c4a47] rounded-full transition-all duration-300"
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(183, 110, 121, 0.35)',
                    fontWeight: '600'
                  }}
                >
                  <span>Maybe later... 🥺</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Stage 3: Celebration */}
        {stage === 3 && (
          <>
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }} />
            
            <div className="relative flex items-center justify-center min-h-screen p-4 sm:p-6 md:p-8 stage-enter" style={{ zIndex: 10 }}>
              <div className="text-center space-y-8 sm:space-y-10 md:space-y-12 max-w-5xl w-full">
                <div className="relative">
                  <h2 className="relative font-italiana text-4xl sm:text-6xl md:text-8xl lg:text-9xl text-[#4a3f3d] text-shadow-strong tracking-wide px-4">
                    She Said YES! 
                  </h2>
                  <div className="flex justify-center gap-4 sm:gap-6 mt-6 sm:mt-8">
                    <Heart className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 text-[#b76e79] animate-pulse" fill="currentColor" />
                  </div>
                </div>

                {letterVisible && (
                  <div className="w-full max-w-2xl mx-auto" style={{ perspective: '1000px' }}>
                  <div 
                    className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-12 lg:p-16 space-y-4 sm:space-y-6 md:space-y-8 letter-fold"
                    style={{ animation: 'letter-unfold 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
                  >
                    <div className="font-cormorant text-left space-y-3 sm:space-y-4 md:space-y-6 text-base sm:text-lg md:text-xl text-[#5c4a47] text-shadow-medium leading-relaxed">
                      <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#4a3f3d] text-shadow-strong">My Dearest Anaswara,</p>
                      
                      <p className="italic">
                        This moment, right here, is the beginning of our beautiful forever.
                      </p>
                      
                      <p>
                        I promise to cherish every sunrise we see together, to hold your hand through
                        every storm, and to love you more with each passing day.
                      </p>
                      
                      <p>
                        You are my inspiration, my joy, my best friend, and now... my Valentine. ✨
                      </p>
                      
                      <p>
                        Thank you for saying yes to this journey. Thank you for choosing us.
                        Together, we'll write the most beautiful love story ever told.
                      </p>
                      
                      <p className="text-xl sm:text-2xl text-center font-italiana text-[#4a3f3d] text-shadow-strong pt-4 sm:pt-6">
                        Forever Yours,
                      </p>
                      <p className="text-2xl sm:text-3xl text-center gradient-text font-playfair font-bold">
                        With All My Heart 💕
                      </p>
                    </div>
                  </div>
                  </div>
                )}

                <div className="flex justify-center gap-2 sm:gap-3 md:gap-4 flex-wrap pt-6 sm:pt-8">
                  {[...Array(5)].map((_, i) => (
                    <Heart
                      key={i}
                      className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-[#b76e79] opacity-70"
                      style={{ 
                        animationDelay: `${i * 0.2}s`,
                        animationDuration: '2s'
                      }}
                      fill="currentColor"
                    />
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}