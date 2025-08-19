
"use client"

import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll, AnimatePresence, useInView } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink, Laptop, Code, Rocket, ChevronLeft, Play, Pause, Figma, Sparkles, ChevronRight, Star, Globe, Database, Zap, Award, Target, Users, Lightbulb, Download, ArrowRight, Eye, Heart, Coffee, Layers,MapPin, Phone, Calendar, GraduationCap, Briefcase } from "lucide-react";

const cn = (...classes: string[]) => classes.filter(Boolean).join(" ");

interface Project {
  name: string;
  achievements: string[];
}

interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  cgpa?: string;
  percentage?: string;
}

interface WorkItem {
  period: string;
  role: string;
  company: string;
  location: string;
  projects?: Project[];
  achievements?: string[];
}

type TimelineItemType = EducationItem | WorkItem;

interface TimelineItemProps {
  item: TimelineItemType;
  type: "education" | "work"; // restrict values
  isLast: boolean;
  index: number;
}


const TimelineItem = ({ item, type, isLast, index }: TimelineItemProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef(null);
  const isEducation = type === 'education';
  const education = isEducation ? (item as EducationItem) : null;
  const work = !isEducation ? (item as WorkItem) : null;
  const Icon = isEducation ? GraduationCap : Briefcase;
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 200);
        }
      },
      { threshold: 0.3 }
    );
    
    if (itemRef.current) {
      observer.observe(itemRef.current);
    }
    
    return () => observer.disconnect();
  }, [index]);
  
  return (
    <div 
      ref={itemRef}
      className={`relative flex items-start group transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
      }`}
    >
      {/* Animated Timeline line */}
      {!isLast && (
        <div className="absolute left-6 top-12 w-0.5 h-full">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-600 to-slate-800"></div>
          <div className={`absolute inset-0 bg-gradient-to-b from-blue-400 via-[#E99856] to-[#A54055] transition-all duration-1000 ${
            isVisible ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0'
          } origin-top`}></div>
        </div>
      )}
      
      {/* Enhanced Timeline dot with multiple glow layers */}
      <div className="relative z-10 flex-shrink-0">
        {/* Outer glow */}
        <div className={`absolute inset-0 w-12 h-12 bg-black rounded-full blur-lg transition-all duration-700 ${
          isVisible ? 'opacity-40 scale-100' : 'opacity-0 scale-50'
        } group-hover:opacity-60 group-hover:scale-110`}></div>
        
        {/* Middle glow */}
        <div className={`absolute inset-1 w-10 h-10 bg-gradient-to-r from-blue-300 via-[#E99856] to-[#A54055] rounded-full blur-md transition-all duration-500 ${
          isVisible ? 'opacity-50 scale-100' : 'opacity-0 scale-75'
        } group-hover:opacity-70`}></div>
        
        {/* Main dot */}
        <div className={`relative flex items-center justify-center w-12 h-12 bg-slate-900 border-2 border-slate-700 rounded-full shadow-2xl transition-all duration-500 ${
          isVisible ? 'scale-100 border-blue-400' : 'scale-0 border-slate-700'
        } group-hover:scale-110 group-hover:border-[#E99856] group-hover:shadow-blue-500/50`}>
          <Icon className={`w-5 h-5 transition-all duration-300 ${
            isVisible ? 'text-blue-400' : 'text-slate-600'
          } group-hover:text-[#E99856] group-hover:scale-110`} />
        </div>
      </div>
      
      {/* Enhanced Content card */}
      <div className={`ml-8 mb-12 flex-1 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}>
        <div className="relative bg-black backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-slate-800 hover:border-slate-600 transition-all duration-500 group-hover:scale-[1.02] overflow-hidden">
          {/* Animated gradient border */}
          <div className="absolute inset-0 rounded-2xl  opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute inset-[1px] rounded-2xl bg-slate-900/90 backdrop-blur-xl"></div>
          
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-[#E99856]/5 to-[#A54055]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
          
          {/* Animated corner accents */}
          <div className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-blue-400/20 to-transparent rounded-tl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-[#A54055]/20 to-transparent rounded-br-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <div className="relative z-10">
            {/* Enhanced Period badge */}
            <div className="flex items-center mb-6">
              <Calendar className="w-4 h-4 text-slate-400 mr-3 group-hover:text-blue-400 transition-colors duration-300" />
              <span className="text-sm font-medium text-slate-300 bg-slate-800/80 px-6 py-3 rounded-full border border-slate-700 group-hover:bg-gradient-to-r group-hover:from-blue-500/20 group-hover:via-[#E99856]/20 group-hover:to-[#A54055]/20 group-hover:border-blue-400/50 group-hover:text-white group-hover:shadow-lg transition-all duration-300">
                {item.period}
              </span>
            </div>
            
            {/* Enhanced Title with gradient animation */}
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:via-[#E99856] group-hover:to-[#A54055] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-500">
              {education ? education.degree : work?.role}
            </h3>
            
            {/* Institution/Company */}
            <h4 className="text-lg font-semibold text-slate-300 mb-4 group-hover:text-white transition-colors duration-300">
              {education ? education.institution : work?.company}
            </h4>
            
            {/* Enhanced Location */}
            <div className="flex items-center text-sm text-slate-400 mb-6">
              <MapPin className="w-4 h-4 mr-3 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300" />
              <span className="group-hover:text-slate-200 transition-colors duration-300">{item.location}</span>
            </div>
            
            {/* Enhanced Additional Info */}
            {education && (education.cgpa || education.percentage) && (
              <div className="text-sm text-slate-400 mb-6">
                <span className="font-medium bg-slate-800/60 px-4 py-2 rounded-full border border-slate-700 group-hover:bg-gradient-to-r group-hover:from-blue-500/10 group-hover:via-[#E99856]/10 group-hover:to-[#A54055]/10 group-hover:border-blue-400/30 group-hover:text-slate-200 transition-all duration-300">
                  {education.cgpa ? `CGPA: ${education.cgpa}` : `Percentage: ${education.percentage}`}
                </span>
              </div>
            )}
            
            {/* Enhanced Projects/Achievements */}
            {work && work?.projects && (
              <div className="mt-6">
                {work.projects.map((project, idx) => (
                  <div key={idx} className={`mb-6 transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                  }`} style={{ transitionDelay: `${(index * 200) + (idx * 100) + 400}ms` }}>
                    <h5 className="font-semibold text-slate-200 mb-4 group-hover:text-blue-300 transition-colors duration-300">{project.name}</h5>
                    <ul className="space-y-3">
                      {project.achievements.map((achievement, achIdx) => (
                        <li key={achIdx} className={`text-sm text-slate-400 flex items-start group-hover:text-slate-300 transition-all duration-500 ${
                          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
                        }`} style={{ transitionDelay: `${(index * 200) + (achIdx * 50) + 600}ms` }}>
                          <span className="w-2 h-2 bg-gradient-to-r from-blue-400 via-[#E99856] to-[#A54055] rounded-full mt-2 mr-4 flex-shrink-0 group-hover:scale-150 group-hover:shadow-lg transition-all duration-300"></span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            
            {work && work?.achievements && (
              <ul className="mt-6 space-y-3">
                {work.achievements.map((achievement, idx) => (
                  <li key={idx} className={`text-sm text-slate-400 flex items-start group-hover:text-slate-300 transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
                  }`} style={{ transitionDelay: `${(index * 200) + (idx * 50) + 400}ms` }}>
                    <span className="w-2 h-2 bg-gradient-to-r from-blue-400 via-[#E99856] to-[#A54055] rounded-full mt-2 mr-4 flex-shrink-0 group-hover:scale-150 group-hover:shadow-lg transition-all duration-300"></span>
                    {achievement}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Timeline = () => {
  const [headerVisible, setHeaderVisible] = useState(false);
  const headerRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    
    if (headerRef.current) {
      observer.observe(headerRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  return (
    <div className="min-h-screen py-16 px-4 relative overflow-hidden">
      {/* Background effects */}
      {/* <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div> */}
      
      {/* Gradient orbs */}
      {/* <div className="absolute top-1/4 -left-48 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div className="absolute top-3/4 -right-48 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
      <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div> */}
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Enhanced Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-20 transition-all duration-1000 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-full border border-slate-700 bg-slate-900/50 backdrop-blur-sm text-sm mb-8 transition-all duration-700 ${
            headerVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          } hover:border-blue-400/50 hover:bg-slate-800/50`}>
            <GraduationCap className="w-5 h-5 text-[#A54055]" />
            <span className="text-slate-300">Resume</span>
          </div>
          
          <h2 className={`text-5xl md:text-7xl font-bold mb-8 leading-tight transition-all duration-1000 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '200ms' }}>
            <span className="text-slate-500">
              Crafting Digital
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-[#E99856] to-[#A54055] bg-clip-text text-transparent">
              Experiences
            </span>
          </h2>
          
          <p className={`text-slate-400 text-lg max-w-2xl mx-auto transition-all duration-1000 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '400ms' }}>
           This is the summary of my professional journey...
          </p>
        </div>
        
        {/* Enhanced Timeline Container */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Education Timeline */}
          <div className={`transition-all duration-1000 ${
            headerVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`} style={{ transitionDelay: '600ms' }}>
            <div className="flex items-center mb-12">
              <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-r from-blue-500 to-[#E99856] rounded-full mr-5 shadow-lg shadow-blue-500/25">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Education</h2>
            </div>
            
            <div className="space-y-0">
              {resumeData.education.map((edu, index) => (
                <TimelineItem 
                  key={index} 
                  item={edu} 
                  type="education" 
                  isLast={index === resumeData.education.length - 1}
                  index={index}
                />
              ))}
            </div>
          </div>
          
          {/* Experience Timeline */}
          <div className={`transition-all duration-1000 ${
            headerVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`} style={{ transitionDelay: '800ms' }}>
            <div className="flex items-center mb-12">
              <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-r from-[#E99856] to-[#A54055] rounded-full mr-5 shadow-lg shadow-purple-500/25">
                <Briefcase className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Professional Experience</h2>
            </div>
            
            <div className="space-y-0">
              {resumeData.experience.map((exp, index) => (
                <TimelineItem 
                  key={index} 
                  item={exp} 
                  type="work" 
                  isLast={index === resumeData.experience.length - 1}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};


const ProjectsWithFolderTabs = () => {
  const [activeTab, setActiveTab] = useState('sukhayu');
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-rotation effect for all devices
  useEffect(() => {
    if (!isAutoPlay) return;
    
    const interval = setInterval(() => {
      setActiveTab(prev => {
        const currentIndex = projects.findIndex(p => p.id === prev);
        const nextIndex = (currentIndex + 1) % projects.length;
        return projects[nextIndex].id;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const projects = [
    {
      id: 'educonvo',
      category: 'education',
      title: 'EduConvo',
      subtitle: 'AI-Driven Student Feedback System',
      description: 'Built an AI-powered feedback platform with real-time conversational analysis, sentiment detection, and ERP integration to improve student-faculty interaction.',
      technologies: ['React.js', 'Next.js', 'Express.js', 'MongoDB', 'NLP'],
      gradient: 'from-cyan-600 to-blue-600',
      icon: Globe,
      iconAnimation: { scale: 1.1 },
      url: 'https://github.com/Aru1417/opine_bot',
      bgColor: 'cyan',
      tabColor: 'bg-cyan-500',
      borderColor: 'border-cyan-500/50'
    },
    {
      id: 'codelab',
      category: 'education',
      title: 'CodeLab',
      subtitle: 'Browser-Based Coding Platform',
      description: 'Created a coding platform for 1,500+ students with support for multiple languages, exam mode, debugging, and assignment management, cutting faculty workload by 25%.',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
      gradient: 'from-pink-600 to-purple-600',
      icon: Rocket,
      iconAnimation: { rotate: 180 },
      url: 'https://github.com/Aru1417/CodeLab/tree/main',
      bgColor: 'pink',
      tabColor: 'bg-pink-500',
      borderColor: 'border-pink-500/50'
    },
    {
      id: 'mulyankan',
      category: 'government',
      title: 'Mulyankan',
      subtitle: 'SIH 2024 – Ministry of Defence',
      description: 'Built during Smart India Hackathon 2024, Mulyankan is a MERN-based platform that simulates real-life boardroom evaluations with AI-driven relevancy checks, expert collaboration tools, and decision-making insights tailored for the Ministry of Defence.',
      technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'AI Integration'],
      gradient: 'from-green-600 to-emerald-600',
      icon: Laptop,
      iconAnimation: { scale: 1.2 },
      url: 'https://sih-froentend.vercel.app/',
      bgColor: 'green',
      tabColor: 'bg-green-500',
      borderColor: 'border-green-500/50'
    },
    {
      id: 'sukhayu',
      category: 'healthcare',
      title: 'Sukhayu',
      subtitle: 'One-stop Healthcare Solution',
      description: 'Developed a healthcare platform bridging patients and doctors with appointment booking, medical history, reminders, ambulance integration, and an AI chatbot for personalized advice.',
      technologies: ['React.js', 'MongoDB', 'Node.js', 'AI Integration'],
      gradient: 'from-purple-600 to-blue-600',
      icon: Sparkles,
      iconAnimation: { rotate: 360 },
      url: 'https://github.com/Aru1417/SUKHAU',
      bgColor: 'purple',
      tabColor: 'bg-purple-500',
      borderColor: 'border-purple-500/50'
    }
  ];

  interface BgColorMap {
    [key: string]: string;
  }
  
  type BgColor = 'purple' | 'cyan' | 'pink' | 'green';
  
  const getBgColorClasses = (bgColor: BgColor): string => {
    const colorMap: BgColorMap = {
      purple: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      cyan: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
      pink: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
      green: 'bg-green-500/20 text-green-300 border-green-500/30'
    };
    return colorMap[bgColor] || colorMap.purple;
  };

  interface StackPosition {
    z: number;
    y: number;
    scale: number;
    rotate: number;
  }

  const getStackPosition = (index: number, activeIndex: number): StackPosition => {
    if (index === activeIndex) return { z: 40, y: 0, scale: 1, rotate: 0 };
    if (index < activeIndex) {
      return { 
        z: 30 - (activeIndex - index) * 5, 
        y: isMobile ? -12 - (activeIndex - index) * 5 : -20 - (activeIndex - index) * 8, 
        scale: isMobile ? 0.92 - (activeIndex - index) * 0.03 : 0.95 - (activeIndex - index) * 0.02,
        rotate: isMobile ? -1 - (activeIndex - index) * 0.5 : -2 - (activeIndex - index) * 1
      };
    }
    return { 
      z: 30 - (index - activeIndex) * 5, 
      y: isMobile ? 12 + (index - activeIndex) * 5 : 20 + (index - activeIndex) * 8, 
      scale: isMobile ? 0.92 - (index - activeIndex) * 0.03 : 0.95 - (index - activeIndex) * 0.02,
      rotate: isMobile ? 1 + (index - activeIndex) * 0.5 : 2 + (index - activeIndex) * 1
    };
  };

  const navigateProject = (direction: 'next' | 'prev') => {
    setActiveTab(prev => {
      const currentIndex = projects.findIndex(p => p.id === prev);
      let nextIndex;
      if (direction === 'next') {
        nextIndex = (currentIndex + 1) % projects.length;
      } else {
        nextIndex = currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
      }
      return projects[nextIndex].id;
    });
  };

  const activeProject = projects.find(p => p.id === activeTab);
  const activeIndex = projects.findIndex(p => p.id === activeTab);
  
  return (
    <section className="py-8 md:py-16 overflow-hidden bg-neutral-950">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        
        {/* Mobile Controls - Only visible on mobile */}
        {isMobile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-between mb-6 px-2"
          >
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsAutoPlay(!isAutoPlay)}
                className="p-2 rounded-full bg-neutral-800/80 backdrop-blur-sm text-neutral-300 hover:text-white hover:bg-neutral-700/80 transition-all border border-neutral-700/50"
              >
                {isAutoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <span className="text-sm text-neutral-400">
                {activeIndex + 1} of {projects.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigateProject('prev')}
                className="p-2.5 rounded-full bg-neutral-800/80 backdrop-blur-sm text-neutral-300 hover:text-white hover:bg-neutral-700/80 transition-all shadow-lg border border-neutral-700/50"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigateProject('next')}
                className="p-2.5 rounded-full bg-neutral-800/80 backdrop-blur-sm text-neutral-300 hover:text-white hover:bg-neutral-700/80 transition-all shadow-lg border border-neutral-700/50"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Desktop Controls */}
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center mb-8 gap-6"
          >
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsAutoPlay(!isAutoPlay)}
                className="p-3 rounded-full bg-neutral-800/80 backdrop-blur-sm text-neutral-300 hover:text-white hover:bg-neutral-700/80 transition-all border border-neutral-700/50 shadow-lg"
              >
                {isAutoPlay ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
              <span className="text-sm text-neutral-400">
                {activeIndex + 1} of {projects.length}
              </span>
              {isAutoPlay && (
                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  Auto-playing
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Folder Tabs - Hidden on all devices */}

        {/* Stacked Project Cards */}
        <div className={`relative max-w-4xl mx-auto ${isMobile ? 'h-[500px]' : 'h-[600px]'} flex items-center justify-center`}>
          
          {/* Desktop Navigation Arrows - Positioned at screen edges */}
          {!isMobile && (
            <>
              <motion.button
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigateProject('prev')}
                className="fixed left-8 top-1/2 -translate-y-1/2 z-50 p-4 rounded-full bg-neutral-800/90 backdrop-blur-sm text-neutral-300 hover:text-white hover:bg-neutral-700/90 transition-all shadow-2xl border border-neutral-700"
              >
                <ChevronLeft className="w-8 h-8" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigateProject('next')}
                className="fixed right-8 top-1/2 -translate-y-1/2 z-50 p-4 rounded-full bg-neutral-800/90 backdrop-blur-sm text-neutral-300 hover:text-white hover:bg-neutral-700/90 transition-all shadow-2xl border border-neutral-700"
              >
                <ChevronRight className="w-8 h-8" />
              </motion.button>
            </>
          )}

          {projects.map((project, index) => {
            const IconComponent = project.icon;
            const stackPos = getStackPosition(index, activeIndex);
            const isActive = index === activeIndex;
            
            return (
              <motion.div
                key={project.id}
                className={`absolute w-full ${isMobile ? 'max-w-sm' : 'max-w-3xl'} cursor-pointer`}
                style={{ zIndex: stackPos.z }}
                animate={{
                  y: stackPos.y,
                  scale: stackPos.scale,
                  rotateZ: stackPos.rotate,
                }}
                transition={{ 
                  type: "spring", 
                  stiffness: 300, 
                  damping: 30,
                  duration: 0.6
                }}
                onClick={() => !isActive && setActiveTab(project.id)}
                whileHover={!isActive ? { 
                  scale: stackPos.scale + 0.02,
                  y: stackPos.y - 5
                } : {}}
              >
                <div className={`relative overflow-hidden rounded-2xl border-2 ${project.borderColor} bg-gradient-to-br from-neutral-900/95 to-neutral-800/95 backdrop-blur-sm shadow-2xl transition-all duration-500 ${
                  isActive ? 'shadow-2xl' : 'shadow-lg opacity-80'
                }`}>
                  <div className={`relative ${isMobile ? 'h-48' : 'h-64'} w-full bg-gradient-to-br ${project.gradient} p-6 md:p-8 flex flex-col justify-center items-center text-center overflow-hidden`}>
                    {/* Animated Background Pattern */}
                    <div className="absolute inset-0 opacity-20">
                      <motion.div
                        animate={{
                          backgroundPosition: ['0% 0%', '100% 100%'],
                        }}
                        transition={{
                          duration: 20,
                          repeat: Infinity,
                          repeatType: 'reverse',
                        }}
                        className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_50%,transparent_75%)] bg-[length:60px_60px]"
                      />
                    </div>
                    <motion.div 
                      whileHover={isActive ? project.iconAnimation : {}}
                      transition={{ duration: 0.5 }}
                      className="relative mb-4 md:mb-6 p-3 md:p-4 rounded-full bg-white/20 backdrop-blur-sm"
                    >
                      <IconComponent className={`${isMobile ? 'w-8 h-8' : 'w-12 h-12'} text-white`} />
                    </motion.div>
                    <h3 className={`relative ${isMobile ? 'text-2xl' : 'text-3xl'} font-bold text-white mb-2 md:mb-3`}>{project.title}</h3>
                    <p className={`relative text-white/90 ${isMobile ? 'text-base' : 'text-lg'}`}>{project.subtitle}</p>
                    
                    {isActive && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute top-4 right-4"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(project.url, "_blank");
                        }}
                      >
                        <div className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors">
                          <ExternalLink className={`${isMobile ? 'w-5 h-5' : 'w-6 h-6'} text-white`} />
                        </div>
                      </motion.div>
                    )}
                  </div>
                  
                  <div className={`${isMobile ? 'p-4' : 'p-8'}`}>
                    <p className={`text-neutral-300 ${isMobile ? 'text-sm' : 'text-base'} leading-relaxed mb-4 md:mb-6`}>
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 md:gap-3">
                      {project.technologies.map((tech) => (
                        <span 
                          key={tech} 
                          className={`px-3 md:px-4 py-1.5 md:py-2 ${isMobile ? 'text-xs' : 'text-sm'} rounded-full ${getBgColorClasses(project.bgColor as BgColor)} font-medium`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Stack indicator for non-active cards */}
                  {!isActive && (
                    <div className="absolute inset-0 bg-black/20 rounded-2xl flex items-center justify-center">
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-white/60 text-base md:text-lg font-medium"
                      >
                        {isMobile ? 'Tap to view' : 'Click to view'}
                      </motion.div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Project Navigation Dots */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center mt-8 md:mt-12 gap-3"
        >
          {projects.map((project, index) => (
            <button
              key={project.id}
              onClick={() => setActiveTab(project.id)}
              className={`${isMobile ? 'w-2.5 h-2.5' : 'w-3 h-3'} rounded-full transition-all duration-300 ${
                activeTab === project.id 
                  ? project.tabColor.replace('bg-', 'bg-') + ' scale-125' 
                  : 'bg-neutral-600 hover:bg-neutral-500'
              }`}
            />
          ))}
        </motion.div>

        {/* Auto-play indicator (Mobile only) */}
        {isMobile && isAutoPlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center mt-4"
          >
            <div className="flex items-center gap-2 text-xs text-neutral-500">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Auto-playing
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

// Shimmer card effect
interface CardShimmerProps {
  children: React.ReactNode;
  className?: string;
}

const CardShimmer = ({ children, className = "" }: CardShimmerProps) => {
  return (
    <div className={`relative group overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
      {children}
    </div>
  );
};

// Spotlight card with advanced effects
interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  href: string;
}

const SpotlightCard = ({ children, className = "", href }: SpotlightCardProps) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <CardShimmer>
      <a
        href={href}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className={`group relative block p-8 rounded-3xl border border-neutral-800/50 bg-neutral-900/30 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:border-cyan-500/50 ${className}`}
      >
        {/* Spotlight effect */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(6, 182, 212, 0.15), transparent 40%)`,
          }}
        />
        
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
             style={{
               backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(6, 182, 212, 0.3) 1px, transparent 0)',
               backgroundSize: '20px 20px'
             }}
        />
        
        {/* Glowing border */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
        
        {/* Content */}
        <div className="relative z-10">
          {children}
        </div>
        
        {/* Animated corners */}
        <div className="absolute top-0 left-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute top-4 left-4 w-0 h-0.5 bg-cyan-400 group-hover:w-12 transition-all duration-500" />
          <div className="absolute top-4 left-4 w-0.5 h-0 bg-cyan-400 group-hover:h-12 transition-all duration-500" />
        </div>
        <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute top-4 right-4 w-0 h-0.5 bg-cyan-400 group-hover:w-12 transition-all duration-500" />
          <div className="absolute top-4 right-4 w-0.5 h-0 bg-cyan-400 group-hover:h-12 transition-all duration-500" />
        </div>
        <div className="absolute bottom-0 left-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute bottom-4 left-4 w-0 h-0.5 bg-cyan-400 group-hover:w-12 transition-all duration-500" />
          <div className="absolute bottom-4 left-4 w-0.5 h-0 bg-cyan-400 group-hover:h-12 transition-all duration-500" />
        </div>
        <div className="absolute bottom-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute bottom-4 right-4 w-0 h-0.5 bg-cyan-400 group-hover:w-12 transition-all duration-500" />
          <div className="absolute bottom-4 right-4 w-0.5 h-0 bg-cyan-400 group-hover:h-12 transition-all duration-500" />
        </div>
      </a>
    </CardShimmer>
  );
};

// Enhanced button with multiple effects
interface GlowButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: "primary" | "secondary";
  className?: string;
}

const GlowButton = ({ children, onClick, variant = "primary", className = "" }: GlowButtonProps) => {
  type Ripple = { x: number; y: number; id: number };
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const addRipple = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple: Ripple = { x, y, id: Date.now() };
    setRipples(prev => [...prev, newRipple]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 1000);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    addRipple(e);
    if (onClick) onClick(e);
  };

  const baseClasses = "group relative px-8 py-4 rounded-2xl font-semibold overflow-hidden transition-all duration-300 transform hover:scale-105 active:scale-95";
  const variants = {
    primary: "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40",
    secondary: "border-2 border-neutral-700 hover:border-cyan-500 bg-transparent backdrop-blur-xl text-white hover:bg-cyan-500/10"
  };

  return (
    <button
      onClick={handleClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/20 to-cyan-400/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute bg-white/30 rounded-full animate-ping pointer-events-none"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            width: 20,
            height: 20,
            animationDuration: '1s'
          }}
        />
      ))}
      
      
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/30 to-blue-600/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
      
      {/* Content */}
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </button>
  );
};




const Spotlight = ({ className, fill }: { className?: string; fill?: string }) => {
  return (
    <svg
      className={cn(
        "animate-pulse pointer-events-none absolute z-[1] h-[169%] w-[138%] lg:w-[84%] opacity-0",
        className ?? ""
      )}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 3787 2842"
      fill="none"
    >
      <g filter="url(#filter)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill={fill || "white"}
          fillOpacity="0.21"
        />
      </g>
      <defs>
        <filter
          id="filter"
          x="0.860352"
          y="0.838989"
          width="3785.16"
          height="2840.26"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="151"
            result="effect1_foregroundBlur_1065_8"
          />
        </filter>
      </defs>
    </svg>
  );
};

const FloatingNav = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const controlNavbar = () => {
      if (window.scrollY > lastScrollY) {
        setIsVisible(false);
        setIsMobileMenuOpen(false); // Close mobile menu when scrolling down
      } else {
        setIsVisible(true);
      }
      setLastScrollY(window.scrollY);
    };
    window.addEventListener('scroll', controlNavbar);
    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, [lastScrollY, mounted]);

  const navItems = [
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" }
  ];

  interface MobileNavClickHandler {
    (link: string): void;
  }

  const handleMobileNavClick: MobileNavClickHandler = (link) => {
    setIsMobileMenuOpen(false);
    // Smooth scroll to section
    const element = document.querySelector(link);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!mounted) return null;

  return (
    <>
      <div
        className={`fixed top-4 inset-x-0 mx-auto z-50 transition-transform duration-500 ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
        style={{ maxWidth: 'fit-content' }}
      >
        <div className="relative">
          {/* Animated background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-xl animate-pulse"></div>
          
          {/* Multiple layered glows for depth */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-violet-500/10 to-fuchsia-500/10 rounded-full blur-2xl opacity-70"></div>
          
          {/* Desktop & Tablet Navigation */}
          <nav className="relative hidden md:flex items-center justify-between px-8 py-4 bg-black/40 backdrop-blur-lg border border-white/10 rounded-full shadow-2xl">
            <div className="flex items-center">
              <div className="relative">
                <motion.h1 
                  whileHover={{ scale: 1.05 }}
                  className="text-xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text text-transparent"
                >
                  Aryan Magdum
                </motion.h1>
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 rounded-lg blur opacity-30 animate-pulse"></div>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.link}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group px-4 py-2 text-sm text-neutral-300 hover:text-white transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                  <div className="absolute inset-0 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <span className="relative z-10 group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {item.name}
                  </span>
                  
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300 rounded-full"></div>
                </motion.a>
              ))}
            </div>
          </nav>

          {/* Mobile Navigation - Only Logo */}
          <nav className="relative md:hidden flex items-center justify-center px-6 py-3 bg-black/40 backdrop-blur-lg border border-white/10 rounded-full shadow-2xl">
            <div className="flex items-center">
              <div className="relative">
                <motion.h1 
                  whileHover={{ scale: 1.05 }}
                  className="text-lg font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text text-transparent"
                >
                  Aryan Magdum
                </motion.h1>
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 rounded-lg blur opacity-30 animate-pulse"></div>
              </div>
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile Hamburger Menu Button - Fixed to Top Right */}
      <motion.button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`fixed top-4 right-4 z-50 md:hidden p-3 bg-black/40 backdrop-blur-lg border border-white/10 rounded-full shadow-2xl transition-transform duration-500 ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        {/* Glow effects for hamburger button */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-lg animate-pulse"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-violet-500/10 to-fuchsia-500/10 rounded-full blur-xl opacity-70"></div>
        
        <div className="relative group text-neutral-300 hover:text-white transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
          <div className="absolute inset-0 bg-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <div className="relative z-10 w-6 h-6 flex flex-col justify-center space-y-1">
            <motion.div 
              animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="w-full h-0.5 bg-current transform origin-center transition-all duration-300"
            />
            <motion.div 
              animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-full h-0.5 bg-current transition-all duration-300"
            />
            <motion.div 
              animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="w-full h-0.5 bg-current transform origin-center transition-all duration-300"
            />
          </div>
        </div>
      </motion.button>

      {/* Mobile Menu Dropdown */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ 
          opacity: isMobileMenuOpen ? 1 : 0,
          y: isMobileMenuOpen ? 0 : -20,
          display: isMobileMenuOpen ? 'block' : 'none'
        }}
        transition={{ duration: 0.3 }}
        className={`fixed top-20 right-4 left-4 z-40 md:hidden ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        } transition-transform duration-500`}
      >
        <div className="relative">
          {/* Mobile menu glow effects */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl blur-xl animate-pulse"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-violet-500/10 to-fuchsia-500/10 rounded-2xl blur-2xl opacity-70"></div>
          
          <div className="relative bg-black/60 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl p-4">
            <div className="flex flex-col space-y-2">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.name}
                  onClick={() => handleMobileNavClick(item.link)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group w-full text-left px-4 py-3 text-neutral-300 hover:text-white transition-all duration-300 rounded-xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <span className="relative z-10 text-base font-medium group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {item.name}
                  </span>
                  
                  <div className="absolute bottom-0 left-4 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-3/4 transition-all duration-300 rounded-full"></div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mobile menu backdrop */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

// Enhanced TextRevealCard with better animations
const TextRevealCard = ({ text, revealText, className }: { text: string; revealText: string; className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div 
      ref={ref}
      className={cn(
        "border border-black/[0.2] group/card relative overflow-hidden bg-transparent rounded-lg",
        className ?? ""
      )}
    >
      <div className="relative h-full w-full p-6">
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: isInView ? 0 : 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center text-white bg-gradient-to-br from-neutral-900/90 to-neutral-800/90 rounded-lg"
        >
          <p className="text-sm font-mono text-center px-4">{text}</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isInView ? 1 : 0, scale: isInView ? 1 : 0.8 }}
          transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
          className="absolute inset-0 flex items-center justify-center text-white bg-gradient-to-br from-blue-900/20 to-purple-900/20 rounded-lg backdrop-blur-sm"
        >
          <p className="text-sm font-mono text-center bg-gradient-to-br from-slate-300 to-slate-500 bg-clip-text text-transparent px-4">
            {revealText}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

// Enhanced CardHoverEffect with more sophisticated animations
interface CardHoverItem {
  title: string;
  icon: React.ReactNode;
  description: string;
  technologies?: string[];
}

const CardHoverEffect = ({ items }: { items: CardHoverItem[] }) => {
  const [hoveredIndex, setHoveredIndex] = useState<null | number>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, idx) => (
        <motion.div
          key={item.title}
          className="relative group block p-2 h-full w-full"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 h-full w-full bg-gradient-to-br from-slate-800/[0.8] to-slate-900/[0.8] block rounded-3xl"
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { duration: 0.15 },
                }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15, delay: 0.2 },
                }}
              />
            )}
          </AnimatePresence>
          
          <div className="rounded-2xl h-full w-full p-6 overflow-hidden bg-gradient-to-br from-neutral-900/50 to-neutral-800/50 border border-neutral-700 group-hover:border-slate-600 relative z-20 backdrop-blur-sm">
            {/* Spotlight effect on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
              <Spotlight className="opacity-60" fill="url(#gradient)" />
            </div>
            
            <div className="relative z-50">
              <div className="p-4">
                <motion.div 
                  className="flex items-center gap-3 mb-4"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all duration-300">
                    {item.icon}
                  </div>
                  <h4 className="text-white font-bold text-lg group-hover:text-blue-300 transition-colors duration-300">{item.title}</h4>
                </motion.div>
                <p className="text-neutral-300 text-sm leading-relaxed group-hover:text-neutral-200 transition-colors duration-300">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {item.technologies?.map((tech, techIdx) => (
                    <motion.span 
                      key={techIdx}
                      whileHover={{ scale: 1.1 }}
                      className="px-2 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 hover:bg-blue-500/30 hover:border-blue-400/50 transition-all duration-200"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* SVG Gradient Definition */}
          <svg width="0" height="0">
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.8" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

// Enhanced TypewriterEffect with cursor animations
interface TypewriterEffectProps {
  words: string[];
  className?: string;
  cursorClassName?: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  delaySpeed?: number;
}

const TypewriterEffect = ({ 
  words,
  className = "",
  cursorClassName = "bg-blue-500",
  typeSpeed = 50,
  deleteSpeed = 30,
  delaySpeed = 1000
}: TypewriterEffectProps) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !words.length) return;
    
    const word = words[currentWordIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(word.substring(0, currentText.length + 1));
        
        if (currentText === word) {
          setTimeout(() => setIsDeleting(true), delaySpeed);
        }
      } else {
        setCurrentText(word.substring(0, currentText.length - 1));
        
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? deleteSpeed : typeSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, currentWordIndex, isDeleting, words, typeSpeed, deleteSpeed, delaySpeed, mounted]);

  if (!mounted) {
    return <span className={cn("inline", className)}>Frontend Developer</span>;
  }

  return (
    <div className={cn("inline", className)}>
      <span>{currentText}</span>
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        className={cn("ml-1 inline-block h-5 w-[3px]", cursorClassName)}
      />
    </div>
  );
};

// Enhanced BackgroundBoxes with interactive effects
const BackgroundBoxes = ({ className }: { className?: string }) => {
  const rows = new Array(150).fill(1);
  const cols = new Array(100).fill(1);
  const colors = [
    "--sky-300",
    "--pink-300", 
    "--green-300",
    "--yellow-300",
    "--red-300",
    "--purple-300",
    "--blue-300",
    "--indigo-300",
    "--violet-300",
  ];
  const getRandomColor = useCallback(() => {
    if (typeof window === "undefined") return colors[0]; // deterministic for SSR
    return colors[Math.floor(Math.random() * colors.length)];
  }, [colors]);

  return (
    <div
      className={cn(
        "absolute left-4 top-4 flex -translate-x-1/2 -translate-y-1/2 h-full w-full scale-[0.5]",
        className ?? ""
      )}
    >
      {rows.map((_, i) => (
        <motion.div
          key={`row-${i}`}
          className="w-16 h-16 border-l border-slate-700 relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.01 }}
        >
          {cols.map((_, j) => (
            <motion.div
              whileHover={{
                backgroundColor: `var(${getRandomColor()})`,
                scale: 1.2,
                transition: { duration: 0 },
              }}
              animate={{
                transition: { duration: 2 },
              }}
              key={`col-${j}`}
              className="w-16 h-16 border-r border-t border-slate-700 relative hover:z-10"
            >
              {j % 2 === 0 && i % 2 === 0 ? (
                <motion.svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="absolute h-6 w-6 -top-3 -left-3 text-slate-700 stroke-[1px] pointer-events-none"
                  whileHover={{ rotate: 180, scale: 1.5 }}
                  transition={{ duration: 0.3 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v12m6-6H6"
                  />
                </motion.svg>
              ) : null}
            </motion.div>
          ))}
        </motion.div>
      ))}
    </div>
  );
};

// FloatingDock
interface FloatingDockItem {
  title: string;
  icon: React.ReactNode;
  href: string;
}

const FloatingDock = ({ items }: { items: FloatingDockItem[] }) => {
  const mouseX = useMotionValue(Infinity);
  const [open, setOpen] = useState(false);
  
  return (
    <>
      {/* Desktop Version (lg and up) */}
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="mx-auto hidden lg:flex h-16 gap-4 items-end rounded-2xl bg-gray-50/80 dark:bg-neutral-900/80 px-4 pb-3 border border-neutral-200 dark:border-neutral-700 backdrop-blur-lg shadow-lg"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {items.map((item) => (
          <IconContainer mouseX={mouseX} key={item.title} {...item} />
        ))}
      </motion.div>

      {/* Tablet Version (md to lg) */}
      <motion.div 
        className="mx-auto hidden md:flex lg:hidden h-14 gap-3 items-center justify-center rounded-xl bg-gray-50/80 dark:bg-neutral-900/80 px-4 py-2 border border-neutral-200 dark:border-neutral-700 backdrop-blur-lg shadow-lg"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {items.map((item) => (
          <motion.a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 w-10 rounded-lg bg-white/50 dark:bg-neutral-800/50 flex items-center justify-center border border-neutral-200 dark:border-neutral-600 hover:border-neutral-400 dark:hover:border-neutral-500 transition-all duration-200 group"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="h-5 w-5 text-neutral-600 dark:text-neutral-300 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors">
              {item.icon}
            </div>
          </motion.a>
        ))}
      </motion.div>

      {/* Mobile Version (sm and down) */}
      <div className="relative block md:hidden">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute bottom-full mb-3 left-1/2 transform -translate-x-1/2"
            >
              {/* Background blur overlay */}
              <div className="absolute inset-0 bg-white/20 dark:bg-black/20 rounded-2xl backdrop-blur-sm border border-neutral-200/50 dark:border-neutral-700/50" />
              
              {/* Items container */}
              <div className="relative flex flex-col gap-2 p-3">
                {items.map((item, index) => (
                  <motion.a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-12 w-12 rounded-full bg-white/80 dark:bg-neutral-800/80 flex items-center justify-center border border-neutral-200 dark:border-neutral-600 hover:border-neutral-400 dark:hover:border-neutral-500 transition-all duration-200 group shadow-sm"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.2 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setOpen(false)}
                  >
                    <div className="h-5 w-5 text-neutral-600 dark:text-neutral-300 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors">
                      {item.icon}
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle Button */}
        <motion.button
          onClick={() => setOpen(!open)}
          className="h-14 w-14 rounded-full bg-white/80 dark:bg-neutral-800/80 flex items-center justify-center border border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-500 transition-all duration-200 shadow-lg backdrop-blur-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <motion.div
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-neutral-600 dark:text-neutral-300"
            >
              <path d="M3 12h18m-9-9v18" />
            </svg>
          </motion.div>
        </motion.button>
      </div>
    </>
  );
};

// Icon Container with smooth transitions
import { MotionValue } from "framer-motion";
const IconContainer = ({
  mouseX,
  title,
  icon,
  href,
}: {
  mouseX: MotionValue<number>;
  title: string;
  icon: React.ReactNode;
  href: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Scale mapping
  const rawSize = useTransform(distance, [-150, 0, 150], [40, 70, 40]);
  const rawIcon = useTransform(distance, [-150, 0, 150], [20, 32, 20]);

  // Smooth spring
  const springConfig = { stiffness: 200, damping: 20, mass: 0.5 };
  const size = useSpring(rawSize, springConfig);
  const sizeIcon = useSpring(rawIcon, springConfig);

  const [hovered, setHovered] = useState(false);

  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      <motion.div
        ref={ref}
        style={{ width: size, height: size }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="rounded-full bg-gray-200 dark:bg-neutral-800 flex items-center justify-center relative transition-colors duration-300 hover:bg-gradient-to-br hover:from-blue-500/20 hover:to-purple-500/20"
      >
        {/* Tooltip */}
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 4 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="px-2 py-0.5 whitespace-pre rounded-md bg-gray-100 border dark:bg-neutral-800 dark:border-neutral-700 text-xs text-neutral-700 dark:text-white absolute left-1/2 -translate-x-1/2 -top-8"
        >
          {title}
        </motion.div>

        {/* Icon */}
        <motion.div
          style={{ width: sizeIcon, height: sizeIcon }}
          className="flex items-center justify-center"
          animate={{ scale: hovered ? 1.1 : 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {icon}
        </motion.div>
      </motion.div>
    </a>
  );
};

// Resume Data (enhanced)
const resumeData = {
  personalInfo: {
    name: "Aryan Prashant Magdum",
    email: "aryanmagdum15@gmail.com",
    phone: "9022477972",
    address: "75, Saint Alphonsus St, Boston, MA",
    summary: "Innovative and quality focused Software Engineer with 2+ years of experience in designing and developing user-centered web applications from initial concept to final, polished deliverable."
  },

  education: [
    {
      degree: "Bachelor of Technology, Computer Science and Engineering",
      institution: "Walchand College of Engineering",
      location: "Sangli, MH - India",
      period: "2021 – 2025",
      cgpa: "7.40"
    },
    {
      degree: "Higher Secondary School",
      institution: "Nav Krishna Valley College",
      location: "Sangli, MH - India",
      period: "2019 – 2021",
      percentage: "94.67%"
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Shri Kantilal Purushottam Das Shah Prashala",
      location: "Sangli, MH - India",
      period: "2019",
      percentage: "80%"
    }
  ],

  experience: [
    {
      role: "Project Intern",
      company: "Veritas Student Outreach Program",
      location: "Remote/India",
      period: "Aug 2024 – Jan 2025",
      projects: [
        {
          name: "Communication Graphs for Security Monitoring",
          achievements: [
            "Developed communication graphs to detect suspicious communication patterns using Isolation Forest (iForest) and ECOD.",
            "Analyzed node relationship properties such as file access time, access frequency, and communication traffic to identify unusual activities and threats.",
            "Detected anomalies like irregular file access patterns and unauthorized file sharing, improving monitoring capabilities by 40%."
          ]
        }
      ]
    },
    {
      role: "iOS App Developer (Freelance)",
      company: "Vivekanand Electrical Industries Pvt Ltd",
      location: "Karnataka, India - Remote",
      period: "Jan 2024 – May 2024",
      projects: [
        {
          name: "iReminder Mobile App",
          achievements: [
            "Crafted iReminder – an innovative mobile app for efficient reminder management.",
            "Built using Xcode and Swift, integrating advanced scheduling and notification features."
          ]
        }
      ]
    },
    {
      role: "Graphic Design Intern",
      company: "Maha Accelerator",
      location: "On-site",
      period: "Dec 2023 – Feb 2024",
      achievements: [
        "Designed engaging social media creatives, posters, and promotional materials using Adobe Photoshop, After Effects, and Canva."
      ]
    },
    
  ],

  skills: {
    programming: ["JavaScript", "Java", "C++", "SQL", "HTML5", "Swift"],
    frameworks: ["React.js", "Tailwind CSS"],
    databases: ["MongoDB", "MySQL"],
    tools: [
      "VS Code",
      "Git",
      "GitHub",
      "JDBC",
      "ShadCN",
      "Adobe Photoshop",
      "Adobe After Effects",
      "Canva",
      "Xcode"
    ],
    core: [
      "OOP",
      "DBMS",
      "Web Development",
      "DSA",
      "Mobile App Development",
      "UI/UX Design",
      "Social Media Marketing"
    ]
  },

  achievements: [
    {
      title: "Published research paper 'EduConvo: AI-Driven Student Feedback System'",
      issuer: "JISEM Journal",
      date: "Jun 2025",
      icon: <Award className="w-5 h-5 text-yellow-400" />
    },
    {
      title: "Finalist (Top 5) – Smart India Hackathon 2024",
      issuer: "SIH (DRDO RAC Challenge)",
      date: "Dec 2024",
      icon: <Target className="w-5 h-5 text-blue-400" />
    },
    {
      title: "Top 5 – Smart India Hackathon 2024 Grand Finale",
      issuer: "SIH",
      date: "2024",
      icon: <Star className="w-5 h-5 text-purple-400" />
    },
    {
      title: "2nd Rank in Genesis OOP Competition",
      issuer: "WCE Sangli",
      date: "2023",
      icon: <Users className="w-5 h-5 text-green-400" />
    },
    {
      title: "Solved 500+ problems on LeetCode",
      issuer: "LeetCode",
      date: "2023",
      icon: <Code className="w-5 h-5 text-orange-400" />
    }
  ],

  links: {
    linkedin: "https://www.linkedin.com/in/aryanmagdum/",
    github: "https://github.com/Aru1417",
    portfolio: "https://aryan-p-magdum.netlify.app/",
    leetcode: "https://leetcode.com/u/Aryan_Magdum/",
    publication: "https://jisem-journal.com/index.php/journal/article/view/10861/5013"
  }
};

// Enhanced Particles Background Effect
const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    interface ParticleType {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      update: () => void;
      draw: () => void;
    }

    const particles: ParticleType[] = [];

    // Set canvas size
    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle class
    class Particle implements ParticleType {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;

      constructor() {
        this.x = Math.random() * (canvas?.width ?? window.innerWidth);
        this.y = Math.random() * (canvas?.height ?? window.innerHeight);
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (canvas) {
          if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
          if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = '#3b82f6';
        ctx.fill();
      }
    }

    // Create particles
    for (let i = 0; i < 100; i++) {
      particles.push(new Particle());
    }

    // Animation loop
    const animate = () => {
      if (!canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      // Draw connections
      particles.forEach((particle, i) => {
        particles.slice(i + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.globalAlpha = (100 - distance) / 100 * 0.1;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = '#8b5cf6';
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none opacity-30"
    />
  );
};

// Enhanced Stats Component
const StatsSection = () => {
  const stats = [
    { number: "2+", label: "Years Experience", icon: <Coffee className="w-6 h-6" /> },
    { number: "15+", label: "Projects Built", icon: <Rocket className="w-6 h-6" /> },
    { number: "500+", label: "Problems Solved", icon: <Code className="w-6 h-6" /> },
    { number: "95%", label: "Client Satisfaction", icon: <Heart className="w-6 h-6" /> }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="mt-12 md:mt-20 px-4 sm:px-6"
    >
      {/* Desktop & Tablet Layout (md and up) */}
      <div className="hidden md:flex justify-center">
        <div className="inline-flex items-center gap-6 lg:gap-8 px-6 lg:px-8 py-4 rounded-full bg-neutral-900/50 border border-neutral-800 backdrop-blur-sm">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx} 
              className="flex items-center gap-3 text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.8 + (idx * 0.1) }}
            >
              {/* <div className="text-white/80">{stat.icon}</div> */}
              <div>
                <div className="text-xl lg:text-2xl font-bold text-white">{stat.number}</div>
                <div className="text-xs lg:text-sm text-neutral-400 whitespace-nowrap">{stat.label}</div>
              </div>
              {/* Divider except after last item */}
              {idx < stats.length - 1 && <div className="w-px h-8 bg-neutral-700 ml-4 lg:ml-6" />}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile Layout (sm and below) */}
      <div className="md:hidden">
        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              className="flex flex-col items-center gap-3 p-4 rounded-xl bg-neutral-900/50 border border-neutral-800 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.8 + (idx * 0.1) }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-white/80 mb-1">{stat.icon}</div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">{stat.number}</div>
                <div className="text-xs text-neutral-400 leading-tight">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Alternative Mobile Layout - Single Column (uncomment if preferred) */}
      {/* 
      <div className="md:hidden space-y-3 max-w-xs mx-auto">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            className="flex items-center gap-4 p-4 rounded-xl bg-neutral-900/50 border border-neutral-800 backdrop-blur-sm"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.8 + (idx * 0.1) }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="text-white/80 flex-shrink-0">{stat.icon}</div>
            <div className="flex-1">
              <div className="text-xl font-bold text-white">{stat.number}</div>
              <div className="text-sm text-neutral-400">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>
      */}
    </motion.div>
  );
};

// Enhanced About Section with reveal animations
const AboutSection = () => {
  const aboutRef = useRef(null);
  const isInView = useInView(aboutRef, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-20 px-4 relative " ref={aboutRef}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-700 bg-neutral-900/50 text-sm mb-8 backdrop-blur-sm">
            <Eye className="w-4 h-4 text-blue-400" />
            About Me
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            
            <span className="text-slate-500"> Engineering </span>
            <br />
           <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
               Digital Innovation
              
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-neutral-300 leading-relaxed">
              I'm a passionate Software Engineer with expertise in full-stack development, 
              specializing in creating innovative web applications that solve real-world problems. 
              With a strong foundation in computer science and hands-on experience in modern technologies.
            </p>
            <p className="text-neutral-400 leading-relaxed">
              My journey in tech has been driven by curiosity and a desire to build meaningful 
              solutions. From developing AI-powered feedback systems to creating scalable web 
              platforms, I enjoy tackling challenges that push the boundaries of what's possible.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <Lightbulb className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-blue-300">Problem Solver</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
                <Layers className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-purple-300">Full Stack</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-500/10 border border-green-500/20">
                <Users className="w-4 h-4 text-green-400" />
                <span className="text-sm text-green-300">Team Player</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-2 gap-4">
              <TextRevealCard
                text="hover to reveal"
                revealText="🚀 Always learning new technologies"
                className="h-32"
              />
              <TextRevealCard
                text="curious mind"
                revealText="💡 Love solving complex problems"
                className="h-32"
              />
              <TextRevealCard
                text="team player"
                revealText="👥 Enjoy collaborative environments"
                className="h-32"
              />
              <TextRevealCard
                text="innovation focus"
                revealText="⚡ Building for the future"
                className="h-32"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Main Portfolio Component
function Portfolio() {
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const dockItems = [
    {
      title: "GitHub",
      icon: <Github className="h-full w-full text-neutral-600 dark:text-neutral-300" />,
      href: "https://github.com/Aru1417",
    },
    {
      title: "LinkedIn", 
      icon: <Linkedin className="h-full w-full text-neutral-600 dark:text-neutral-300" />,
      href: "https://www.linkedin.com/in/aryanmagdum/",
    },
    {
      title: "Email",
      icon: <Mail className="h-full w-full text-neutral-600 dark:text-neutral-300" />,
      href: "mailto:aryanmagdum15@gmail.com",
    },
    {
      title: "Resume",
      icon: <Download className="h-full w-full text-neutral-600 dark:text-neutral-300" />,
      href: "/Aryan_P_Magdum_Resume.pdf",
    },
  ];

  const skillsData = [
    {
      title: "Frontend Development",
      icon: <Code className="w-6 h-6 text-blue-400" />,
      description: "Building responsive and interactive user interfaces with modern frameworks and libraries.",
      technologies: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion", "Redux"]
    },
    {
      title: "Backend Development", 
      icon: <Database className="w-6 h-6 text-green-400" />,
      description: "Creating robust server-side applications and APIs with scalable architectures.",
      technologies: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JWT", "Middleware"]
    },
    {
      title: "Cloud & DevOps",
      icon: <Zap className="w-6 h-6 text-yellow-400" />,
      description: "Deploying and managing applications with modern cloud infrastructure.",
      technologies: ["AWS", "Vercel", "Docker", "CI/CD", "Git", "Linux"]
    },
    {
      title: "Design & UX",
      icon: <Figma className="w-6 h-6 text-pink-400" />,
      description: "Creating intuitive user experiences with modern design principles.",
      technologies: ["Figma", "Adobe XD", "UI/UX Design", "Prototyping", "User Research", "Design Systems"]
    },
    {
      title: "AI & Machine Learning",
      icon: <Rocket className="w-6 h-6 text-cyan-400" />,
      description: "Integrating AI capabilities and building intelligent applications.",
      technologies: ["OpenAI APIs", "TensorFlow", "Python", "Data Processing", "NLP", "AI Integration"]
    },
    {
      title: "Mobile Development",
      icon: <Laptop className="w-6 h-6 text-indigo-400" />,
      description: "Creating cross-platform mobile applications with native performance.",
      technologies: ["React Native", "Swift", "iOS Development", "Xcode", "Mobile UI/UX"]
    }
  ];

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Aryan_P_Magdum_Resume.pdf"; 
    link.download = "Aryan_Magdum_Resume.pdf";
    link.click();
  };

  const downloadResume = () => {
    // Create resume content
    const resumeContent = `
ARYAN PRASHANT MAGDUM
Software Engineer

📧 ${resumeData.personalInfo.email}
📞 ${resumeData.personalInfo.phone}
📍 ${resumeData.personalInfo.address}

SUMMARY
${resumeData.personalInfo.summary}

EDUCATION
${resumeData.education.map(edu => `
${edu.degree}
${edu.institution}
${edu.location} | ${edu.period}
${edu.cgpa ? 'CGPA: ' + edu.cgpa : ''}
${edu.percentage ? 'Percentage: ' + edu.percentage : ''}
`).join('\n')}

PROFESSIONAL EXPERIENCE
${resumeData.experience.map(exp => `
${exp.role} @ ${exp.company}
${exp.location} | ${exp.period}

${exp.projects ? exp.projects.map(project => `
${project.name}:
${project.achievements.map(achievement => `• ${achievement}`).join('\n')}
`).join('\n') : exp.achievements ? exp.achievements.map(achievement => `• ${achievement}`).join('\n') : ''}
`).join('\n')}

SKILLS
Programming: ${resumeData.skills.programming.join(', ')}
Frameworks: ${resumeData.skills.frameworks.join(', ')}
Databases: ${resumeData.skills.databases.join(', ')}
Tools: ${resumeData.skills.tools.join(', ')}

ACHIEVEMENTS
${resumeData.achievements.map(achievement => `• ${achievement.title} - ${achievement.issuer} (${achievement.date})`).join('\n')}
    `;

    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Aryan_Magdum_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  if (!mounted) {
    return <div className="bg-black min-h-screen" />;
  }

  return (
    <div className="text-white min-h-screen relative overflow-hidden ">
      {/* Loading Screen with enhanced animations */}
   <AnimatePresence>
  {loading && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div className="relative flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="relative flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="relative h-16 w-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute h-12 w-12 border-4 border-purple-500/20 border-b-purple-500 rounded-full"
          />
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-center text-neutral-400 font-mono"
        >
          Loading Portfolio...
        </motion.p>
      </div>
    </motion.div>
  )}
</AnimatePresence>
      {!loading && (
        <>
          <FloatingNav />
          <ParticleBackground />

          {/* Floating Dock */}
          <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-50">
            <FloatingDock items={dockItems} />
          </div>

          {/* Hero Section with enhanced effects */}
          <section className="relative min-h-screen flex items-center justify-center overflow-hidden ">
            <BackgroundBoxes className="opacity-30" />
            {/* <Meteors number={30} /> */}
            
            {/* Spotlight effect */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
              <Spotlight className="opacity-40" fill="url(#heroGradient)" />
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-center z-50 relative px-4"
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-700 bg-neutral-900/50 text-sm mb-8 backdrop-blur-sm"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-4 h-4 text-blue-400" />
                </motion.div>
                Available for full-time opportunities
              </motion.div>
              
              <motion.h1 
                className="text-5xl md:text-7xl font-bold mb-6"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                Hi, I'm{" "}
                <motion.span 
                  className="bg-gradient-to-r from-[#F59E0B] to-[#EF4444] bg-clip-text text-transparent"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  Aryan
                </motion.span>
              </motion.h1>
              
              <motion.div 
                className="text-xl md:text-2xl text-neutral-300 mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              >
                I'm a{" "}
                <TypewriterEffect
                  words={["Software Engineer", "Frontend Developer", "Problem Solver", "AI Enthusiast", "Full Stack Developer"]}
                  className="text-blue-400"
                />
              </motion.div>

              <motion.div 
  className="flex flex-col sm:flex-row gap-4 justify-center items-center"
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 1.4 }}
>
  <motion.button
    whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)" }}
    whileTap={{ scale: 0.95 }}
    className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-[#014AAd] to-[#98a8b5] rounded-lg font-medium hover:from-[#014AAD] hover:to-[#98999a] transition-colors group min-w-[200px]"
  >
    <a href="#projects" className="flex items-center justify-center gap-2">
      View My Work
      <motion.div
        animate={{ x: [0, 5, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <ChevronRight className="w-4 h-4" />
      </motion.div>
    </a>
  </motion.button>
  <motion.button
    whileHover={{ scale: 1.05, borderColor: "rgba(139, 92, 246, 0.8)" }}
    whileTap={{ scale: 0.95 }}
    onClick={handleDownload}
    className="w-full sm:w-auto px-8 py-3 border border-neutral-700 hover:border-neutral-600 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 group min-w-[200px]"
  >
    <motion.div
      animate={{ y: [0, -2, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <Download className="w-4 h-4" />
    </motion.div>
    Download Resume
  </motion.button>
</motion.div>
</motion.div>

            {/* SVG Gradients */}
            <svg width="0" height="0">
              <defs>
                <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#EC4899" stopOpacity="0.4" />
                </linearGradient>
              </defs>
            </svg>
          </section>

          {/* Stats Section */}
          <StatsSection />

          {/* About Section */}
          <AboutSection />

          {/* Skills Section */}
          <section id="skills" className="py-20 px-4 relative">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-700 bg-neutral-900/50 text-sm mb-8 backdrop-blur-sm">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  My Skills
                </div>
                <h2 className="text-4xl md:text-6xl font-bold mb-8">
                  <span className="bg-gradient-to-r from-yellow-400 to-red-600 bg-clip-text text-transparent">
                    Technical
                  </span>
                  <br />
                  Expertise
                </h2>
                <p className="text-neutral-400 max-w-2xl mx-auto">
                  A comprehensive toolkit of modern technologies and frameworks 
                  that I use to bring ideas to life.
                </p>
              </motion.div>

              <CardHoverEffect items={skillsData} />
            </div>
          </section>

         
          {/* Experience Section */}
          <Timeline/>

          {/* Projects Section */}
         <section id="projects" className="relative py-20 px-4">
  <div className="absolute inset-0 "></div>

  <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="text-center mb-16"
>
  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-700 bg-neutral-900/50 text-sm mb-8 backdrop-blur-sm">
    <Laptop className="w-4 h-4 text-green-400" />
    My Projects
  </div>
  <h2 className="text-4xl md:text-6xl font-bold mb-8">
    <span className="bg-gradient-to-r from-green-400 to-blue-600 bg-clip-text text-transparent">
      Showcase of
    </span>
    <br />
    My Projects
  </h2>
  <p className="text-neutral-400 max-w-2xl mx-auto">
    A curated collection of my development work highlighting modern web technologies and innovative solutions.
  </p>
</motion.div>
      
    {/* <CardHoverEffect items={skillsData} /> */}     

    {/* Featured Projects Grid */}
   
          <ProjectsWithFolderTabs/>

          {/* Contact Section */}
          <section className="relative min-h-screen  overflow-hidden">
      {/* Meteors background */}
      {/* <Meteors number={30} /> */}
      
      {/* Main content with lamp effect */}
      {/* <LampContainer> */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center z-50"
        >
          {/* Main heading with advanced text effects */}
          <h1 className="text-4xl md:text-6xl font-black mb-8 relative">
            <span className="bg-gradient-to-r from-cyan-200 via-white to-cyan-200 bg-clip-text text-transparent animate-pulse">
              Let's Build
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-300 via-cyan-300 to-purple-300 bg-clip-text text-transparent">
              Something Amazing
            </span>
            {/* Glowing text shadow */}
            <div className="absolute inset-0 bg-gradient-to-rblur-3xl -z-10" />
          </h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-neutral-300 mb-16 max-w-2xl mx-auto"
          >
            Ready to turn your ideas into reality? Let's discuss your next project and create something extraordinary together.
          </motion.p>

          {/* Enhanced contact cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-4xl mx-auto"
          >
            <SpotlightCard href={`mailto:${resumeData.personalInfo.email}`}>
              <div className="text-center">
                <div className="relative mb-6 inline-block">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 group-hover:from-cyan-400/30 group-hover:to-blue-400/30 transition-all duration-300">
                    <Mail className="w-10 h-10 text-cyan-400 group-hover:text-cyan-300 transition-colors group-hover:rotate-0 group-hover:scale-110" />
                  </div>
                  <div className="absolute inset-0 rounded-2xl bg-cyan-400/30 blur-xl group-hover:bg-cyan-300/40 transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-cyan-300 transition-colors">Email</h3>
                <p className="text-neutral-400 group-hover:text-neutral-300 transition-colors">{resumeData.personalInfo.email}</p>
              </div>
            </SpotlightCard>

            <SpotlightCard href="https://github.com/aru1417">
              <div className="text-center">
                <div className="relative mb-6 inline-block">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-gray-500/20 to-neutral-500/20 group-hover:from-gray-400/30 group-hover:to-neutral-400/30 transition-all duration-300">
                    <Github className="w-10 h-10 text-gray-400 group-hover:text-gray-300 transition-colors group-hover:rotate-0 group-hover:scale-110" />
                  </div>
                  <div className="absolute inset-0 rounded-2xl bg-gray-400/30 blur-xl group-hover:bg-gray-300/40 transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-gray-300 transition-colors">GitHub</h3>
                <p className="text-neutral-400 group-hover:text-neutral-300 transition-colors">@aryanmagdum</p>
              </div>
            </SpotlightCard>

            <SpotlightCard href="https://linkedin.com/in/aryanmagdum">
              <div className="text-center">
                <div className="relative mb-6 inline-block">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 group-hover:from-blue-400/30 group-hover:to-indigo-400/30 transition-all duration-300">
                    <Linkedin className="w-10 h-10 text-blue-400 group-hover:text-blue-300 transition-colors group-hover:rotate-0 group-hover:scale-110" />
                  </div>
                  <div className="absolute inset-0 rounded-2xl bg-blue-400/30 blur-xl group-hover:bg-blue-300/40 transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-blue-300 transition-colors">LinkedIn</h3>
                <p className="text-neutral-400 group-hover:text-neutral-300 transition-colors">@aryan-magdum</p>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Enhanced CTA buttons */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.6 }}
  className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center w-full max-w-md sm:max-w-none mx-auto"
>
  <a 
    href="mailto:aryanmagdum15@gmail.com"
    className="w-full sm:w-auto"
  >
    <GlowButton variant="primary" className="w-full sm:w-auto sm:min-w-[180px]">
      <Mail className="w-5 h-5" />
      Send Message
      <Sparkles className="w-4 h-4 opacity-70" />
    </GlowButton>
  </a>
  
  <GlowButton 
    variant="secondary" 
    onClick={handleDownload}
    className="w-full sm:w-auto sm:min-w-[180px]"
  >
    <Download className="w-5 h-5" />
    Download Resume
    <Zap className="w-4 h-4 opacity-70" />
  </GlowButton>
</motion.div>
</motion.div>
      {/* </LampContainer> */}

      <style jsx>{`
        @keyframes meteor-effect {
          to {
            transform: rotate(215deg) translateX(300px);
            opacity: 0;
          }
        }
        
        .animate-meteor-effect {
          animation: meteor-effect linear infinite;
        }
      `}</style>
    </section>

          {/* Footer */}
          <footer className="relative py-12 px-4 border-t border-neutral-800">
            <div className="max-w-7xl mx-auto text-center relative z-10">
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="text-neutral-400"
              >
                © 2024 Aryan Magdum. Built with React, Framer Motion, and lots of{" "}
                <span className="inline-block animate-bounce">☕</span>
              </motion.p>
            </div>
          </footer>
          </div>
          </section>
        </>
      )}
    </div>
  );
}

export default Portfolio;