import { motion } from "framer-motion";
import TypewriterEffect from 'react-typewriter-effect';

export const BannerLogo = () => {
  return (
    <div className="flex justify-center">
      <motion.h1 
        className="text-4xl md:text-8xl font-bold tracking-tight relative flex items-center"
        initial="hidden"
        animate="visible"
      >
        <motion.span 
          className="text-black"
          variants={{
            hidden: { opacity: 0 },
            visible: { 
              opacity: 1,
              transition: { duration: 0.5 }
            }
          }}
        >
          Insight
        </motion.span>
        
        <motion.span 
          className="text-red-600 relative"
          variants={{
            hidden: { opacity: 0 },
            visible: { 
              opacity: 1,
              transition: { delay: 0.8, duration: 0.5 }
            }
          }}
        >
          <div className="inline-block">
            <TypewriterEffect
              text="Study"
              cursorColor="#dc2626" // red-600
              typeSpeed={150}
              startDelay={1300} // matches your existing delay
              hideCursorAfterText
              textStyle={{
                fontSize: 'inherit',
                fontWeight: 'inherit',
                display: 'inline-block'
              }}
            />
          </div>
          <motion.div
            className="absolute bottom-0 left-0 w-0 h-1 bg-red-600"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ delay: 2.1, duration: 0.8, ease: "easeOut" }}
          />
        </motion.span>
      </motion.h1>
    </div>
  );
};