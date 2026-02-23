"use client";
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { Heart, Gem } from 'lucide-react'; 

export default function StoryTimeline() {
  return (
    <section className="bg-dark-bg py-20 px-4 border-t border-white/10">
        <div className="text-center mb-16">
            <h2 className="text-sm sm:text-base tracking-[0.3em] text-gray-400 uppercase mb-4">Our Journey</h2>
            <h3 className="text-4xl sm:text-6xl font-serif text-wedding-gold">How We Got Here</h3>
        </div>
      <VerticalTimeline lineColor="#D4AF37">
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: '#1a1a1a', color: '#fff', border: '1px solid #D4AF37' }}
          contentArrowStyle={{ borderRight: '7px solid  #D4AF37' }}
          date="2018" 
          iconStyle={{ background: '#D4AF37', color: '#fff' }}
          icon={<Heart />}
        >
          <h3 className="vertical-timeline-element-title text-xl font-serif text-wedding-gold">First Meeting</h3>
          <p className="text-gray-300">
            The day our paths crossed and destiny began its work.
          </p>
        </VerticalTimelineElement>

        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: '#1a1a1a', color: '#fff', border: '1px solid #D4AF37' }}
          contentArrowStyle={{ borderRight: '7px solid  #D4AF37' }}
          date="April 11, 2026"
          iconStyle={{ background: '#fff', color: '#D4AF37' }}
          icon={<Gem />} 
        >
          <h3 className="vertical-timeline-element-title text-xl font-serif text-wedding-gold">The Big Day</h3>
          <p className="text-gray-300">
            The moment we say "I Do" and begin our forever together.
          </p>
        </VerticalTimelineElement>

      </VerticalTimeline>
    </section>
  );
}