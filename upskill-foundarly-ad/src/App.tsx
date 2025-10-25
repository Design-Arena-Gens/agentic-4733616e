import { useState, useEffect } from 'react'
import { ArrowRight, Code, Users, TrendingUp, CheckCircle, Target, Zap } from 'lucide-react'
import './App.css'

function App() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
        ></div>
        
        <div className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Transform Your Future with
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              Upskill Foundarly
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Master technical skills, build interpersonal excellence, and develop entrepreneurial mindset for guaranteed results
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform duration-300 flex items-center gap-2">
              Start Your Journey
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-white bg-opacity-10 backdrop-blur-lg text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-opacity-20 transition-all duration-300 border border-white border-opacity-20">
              View Success Stories
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="text-white">
              <div className="text-5xl font-bold mb-2">10,000+</div>
              <div className="text-xl opacity-90">Students Transformed</div>
            </div>
            <div className="text-white">
              <div className="text-5xl font-bold mb-2">95%</div>
              <div className="text-xl opacity-90">Success Rate</div>
            </div>
            <div className="text-white">
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-xl opacity-90">Partner Companies</div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-lg">
                  <Code className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-4xl font-bold text-white">Technical Excellence</h2>
              </div>
              <p className="text-xl text-gray-300 mb-6">
                Master cutting-edge technologies and build real-world projects that matter. Our hands-on curriculum ensures you're job-ready from day one.
              </p>
              <ul className="space-y-4">
                {[
                  'Full-Stack Development with Modern Frameworks',
                  'Cloud Computing & DevOps Practices',
                  'AI & Machine Learning Fundamentals',
                  'Data Structures & Algorithm Mastery',
                  'System Design & Architecture'
                ].map((skill, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-300">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <span className="text-lg">{skill}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-8 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-transform duration-300">
                Explore Technical Track
              </button>
            </div>
            <div className="order-1 lg:order-2">
              <img 
                src="/images/technical-skills.jpg" 
                alt="Students learning technical skills in a modern classroom"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/600x400/1e293b/60a5fa?text=Technical+Skills'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interpersonal Skills Section */}
      <section className="py-20 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="/images/teamwork.jpg" 
                alt="Team collaborating and working together on a project"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/600x400/1e293b/a78bfa?text=Teamwork+%26+Collaboration'
                }}
              />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-lg">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-4xl font-bold text-white">Interpersonal Mastery</h2>
              </div>
              <p className="text-xl text-gray-300 mb-6">
                Develop the soft skills that set you apart. Learn to communicate effectively, lead teams, and build lasting professional relationships.
              </p>
              <ul className="space-y-4">
                {[
                  'Effective Communication & Presentation',
                  'Leadership & Team Management',
                  'Conflict Resolution & Negotiation',
                  'Emotional Intelligence Development',
                  'Networking & Personal Branding'
                ].map((skill, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-300">
                    <CheckCircle className="w-6 h-6 text-purple-500 flex-shrink-0 mt-1" />
                    <span className="text-lg">{skill}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-transform duration-300">
                Explore Interpersonal Track
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Entrepreneurship Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 p-3 rounded-lg">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-4xl font-bold text-white">Entrepreneurial Mindset</h2>
              </div>
              <p className="text-xl text-gray-300 mb-6">
                Think like a founder, act like a leader. Learn to identify opportunities, build businesses, and create value in any environment.
              </p>
              <ul className="space-y-4">
                {[
                  'Business Model Development & Validation',
                  'Startup Strategy & Execution',
                  'Financial Planning & Fundraising',
                  'Product Management & Growth Hacking',
                  'Innovation & Creative Problem Solving'
                ].map((skill, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-300">
                    <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-1" />
                    <span className="text-lg">{skill}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-8 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-transform duration-300">
                Explore Entrepreneurship Track
              </button>
            </div>
            <div className="order-1 lg:order-2">
              <img 
                src="/images/entrepreneurship.jpg" 
                alt="Entrepreneurs working on business strategy and innovation"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/600x400/1e293b/fb923c?text=Entrepreneurship'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Results-Oriented Section */}
      <section className="py-20 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-4 rounded-full">
              <Target className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Results You Can Measure
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            We don't just teach—we deliver outcomes. Every program is designed with clear milestones and measurable results.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-slate-800 bg-opacity-50 backdrop-blur-lg p-8 rounded-2xl border border-slate-700">
              <Zap className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Fast Track Learning</h3>
              <p className="text-gray-300">Complete comprehensive programs in 12-16 weeks with intensive, focused training</p>
            </div>
            <div className="bg-slate-800 bg-opacity-50 backdrop-blur-lg p-8 rounded-2xl border border-slate-700">
              <Target className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Career Placement</h3>
              <p className="text-gray-300">95% job placement rate within 3 months of graduation with top companies</p>
            </div>
            <div className="bg-slate-800 bg-opacity-50 backdrop-blur-lg p-8 rounded-2xl border border-slate-700">
              <TrendingUp className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Salary Growth</h3>
              <p className="text-gray-300">Average 60% salary increase for graduates within first year</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-1 rounded-2xl inline-block">
            <div className="bg-slate-900 px-8 py-6 rounded-2xl">
              <p className="text-2xl font-bold text-white mb-2">Money-Back Guarantee</p>
              <p className="text-gray-300">If you don't see results, we'll refund 100% of your investment</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-white opacity-90 mb-8">
            Join thousands of successful graduates who've accelerated their careers with Upskill Foundarly
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300 flex items-center justify-center gap-2">
              Apply Now
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-purple-600 transition-all duration-300">
              Schedule a Call
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Upskill Foundarly</h3>
          <p className="text-gray-400 mb-6">Empowering the next generation of tech leaders</p>
          <div className="flex justify-center gap-8 text-gray-400">
            <a href="#" className="hover:text-white transition-colors">About</a>
            <a href="#" className="hover:text-white transition-colors">Programs</a>
            <a href="#" className="hover:text-white transition-colors">Success Stories</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-gray-500 mt-8">© 2025 Upskill Foundarly. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
