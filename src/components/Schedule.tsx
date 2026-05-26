import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

interface ClassSlot {
  time: string;
  name: string;
  teacher: string;
  color: string;
}

const scheduleData: Record<string, ClassSlot[]> = {
  Lundi: [
    { time: '07:00', name: 'Hatha Yoga', teacher: 'Sophie', color: '#4A6741' },
    { time: '12:15', name: 'Vinyasa Flow', teacher: 'Marc', color: '#C9A96E' },
    { time: '18:30', name: 'Yin Yoga', teacher: 'Amandine', color: '#9B8EC4' },
  ],
  Mardi: [
    { time: '07:00', name: 'Ashtanga', teacher: 'Marc', color: '#E07A5F' },
    { time: '12:15', name: 'Hatha Yoga', teacher: 'Sophie', color: '#4A6741' },
    { time: '19:00', name: 'Vinyasa Flow', teacher: 'Amandine', color: '#C9A96E' },
  ],
  Mercredi: [
    { time: '07:00', name: 'Vinyasa Flow', teacher: 'Marc', color: '#C9A96E' },
    { time: '12:15', name: 'Yin Yoga', teacher: 'Amandine', color: '#9B8EC4' },
    { time: '18:30', name: 'Hatha Yoga', teacher: 'Sophie', color: '#4A6741' },
  ],
  Jeudi: [
    { time: '07:00', name: 'Hatha Yoga', teacher: 'Sophie', color: '#4A6741' },
    { time: '12:15', name: 'Ashtanga', teacher: 'Marc', color: '#E07A5F' },
    { time: '19:00', name: 'Yin Yoga', teacher: 'Amandine', color: '#9B8EC4' },
  ],
  Vendredi: [
    { time: '07:00', name: 'Vinyasa Flow', teacher: 'Amandine', color: '#C9A96E' },
    { time: '12:15', name: 'Hatha Yoga', teacher: 'Sophie', color: '#4A6741' },
    { time: '18:00', name: 'Ashtanga', teacher: 'Marc', color: '#E07A5F' },
  ],
  Samedi: [
    { time: '09:00', name: 'Hatha Yoga', teacher: 'Sophie', color: '#4A6741' },
    { time: '10:30', name: 'Vinyasa Flow', teacher: 'Marc', color: '#C9A96E' },
    { time: '14:00', name: 'Yin Yoga', teacher: 'Amandine', color: '#9B8EC4' },
  ],
  Dimanche: [
    { time: '09:30', name: 'Yin Yoga', teacher: 'Amandine', color: '#9B8EC4' },
    { time: '11:00', name: 'Hatha Yoga', teacher: 'Sophie', color: '#4A6741' },
  ],
};

const days = Object.keys(scheduleData);

const Schedule: React.FC = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeDay, setActiveDay] = useState('Lundi');

  return (
    <section id="planning" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#C9A96E] text-sm tracking-[0.2em] uppercase font-semibold">
            Planning
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-[#2D3436]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Planning de la semaine
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide"
          style={{ scrollbarWidth: 'none' }}
        >
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                activeDay === day
                  ? 'bg-[#4A6741] text-white shadow-lg shadow-[#4A6741]/20'
                  : 'bg-[#FAF8F5] text-[#636E72] hover:bg-[#F0EDE8]'
              }`}
            >
              {day}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {scheduleData[activeDay].map((slot, i) => (
              <motion.div
                key={`${activeDay}-${slot.time}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="group relative bg-[#FAF8F5] rounded-2xl p-6 hover:shadow-xl transition-all duration-500 cursor-pointer overflow-hidden"
              >
                <div
                  className="absolute top-0 left-0 w-1 h-full transition-all duration-300 group-hover:w-2"
                  style={{ backgroundColor: slot.color }}
                />
                <div className="pl-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-light text-[#2D3436]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {slot.time}
                    </span>
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: slot.color }}
                    />
                  </div>
                  <h4 className="text-lg font-semibold text-[#2D3436] mb-1">{slot.name}</h4>
                  <p className="text-sm text-[#636E72]">
                    {`avec ${slot.teacher}`}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Schedule;
