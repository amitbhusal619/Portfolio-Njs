'use client';

import React from 'react';
import Image from 'next/image';
import profileImage from '@/profile.jpg';

export default function About() {
  return (
    <section id="about" className="min-h-screen py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-linear-to-r from-cyan-500 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-300"></div>
            <div className="relative bg-slate-800 rounded-lg p-1">
              <div className="w-64 h-64 md:w-72 md:h-72 mx-auto rounded-lg overflow-hidden">
                <Image
                  src={profileImage}
                  alt="Amit Bhusal - Full Stack Developer"
                  width={500}
                  height={500}
                  className="w-full h-full object-cover rounded-lg"
                  priority
                />
              </div>
              <p className="text-center text-xl font-semibold text-cyan-400 mt-4">
                Amit Bhusal
              </p>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white">
              Full Stack Developer & Creative Problem Solver
            </h3>
            
            <p className="text-gray-300 leading-relaxed">
              I'm Amit Bhusal, a passionate full stack developer specializing in building exceptional digital experiences. 
              Currently focused on creating responsive web applications using React, Next.js, and modern 
              web technologies.
            </p>

            <p className="text-gray-300 leading-relaxed">
              With a strong foundation in both frontend and backend development, I enjoy turning complex 
              problems into simple, beautiful, and intuitive solutions. When I'm not coding, you'll find me 
              learning new technologies and contributing to open-source projects.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-slate-800 p-4 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-colors">
                <p className="text-3xl font-bold text-cyan-400">2+</p>
                <p className="text-gray-400">Years Experience</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg border border-purple-500/20 hover:border-purple-500/50 transition-colors">
                <p className="text-3xl font-bold text-purple-400">20+</p>
                <p className="text-gray-400">Projects Completed</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-colors">
                <p className="text-3xl font-bold text-cyan-400">15+</p>
                <p className="text-gray-400">Happy Clients</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg border border-purple-500/20 hover:border-purple-500/50 transition-colors">
                <p className="text-3xl font-bold text-purple-400">∞</p>
                <p className="text-gray-400">Coffee Cups</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
