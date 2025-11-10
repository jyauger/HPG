import React, { useState, useRef, forwardRef, Ref } from 'react';
// NOTE: Removed unused Firestore imports since we are using a Cloud Function now
// import { db } from '../firebase/config';
// import { collection, addDoc, serverTimestamp } from 'firebase/firestore'; 
import { PhoneIcon, TextIcon, MailIcon, LocationPinIcon, ClockIcon, CheckCircleIcon, ExclamationCircleIcon, FacebookIcon, QuoteIcon } from './Icons';

// Sub-components defined in the same file for simplicity

// Header Component
const Header: React.FC = () => (
    <header className="bg-black/90 backdrop-blur-sm text-white py-2 px-4 sm:px-6 lg:px-8 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <a href="/" aria-label="Hyperformance Garage Home" className="p-0.5">
                <span className="text-xl md:text-2xl font-bold tracking-wider text-white">
                    HYPERFORMANCE GARAGE
                </span>
            </a>
            <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm text-gray-300">
                <a href="tel:+19193725223" className="flex items-center gap-2 hover:text-white transition-colors">
                    <PhoneIcon className="h-4 w-4" />
                    <span>(919) 372-5223</span>
                </a>
                <a href="sms:+19194481506" className="flex items-center gap-2 hover:text-white transition-colors">
                    <TextIcon className="h-4 w-4" />
                    <span>Text: (919) 448-1506</span>
                </a>
                <a href="mailto:jeffreyyauger@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
                    <MailIcon className="h-4 w-4" />
                    <span>jeffreyyauger@gmail.com</span>
                </a>
                <a href="https://www.facebook.com/HyperformanceGarage/" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook" className="hover:text-white transition-colors">
                    <FacebookIcon className="h-5 w-5" />
                </a>
            </div>
        </div>
    </header>
);

// Hero Component
interface HeroProps {
    onCtaClick: () => void;
}
const Hero: React.FC<HeroProps> = ({ onCtaClick }) => (
    <section className="bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white text-center py-20 md:py-32 px-4">
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
                Power. Precision. Perfection.
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Expert Tuning, Repair & Maintenance for Your German Machine
            </p>
            <button onClick={onCtaClick} className="bg-[#c41e3a] hover:bg-[#a01729] text-white py-3 px-10 rounded-md font-bold text-lg transition-transform transform hover:scale-105 shadow-lg">
                Get Your Quote Today
            </button>
        </div>
    </section>
);


// Why Choose Us Component
const WhyChooseUs: React.FC = () => {
    const features = [
        { icon: '🏆', title: 'Certified Expertise', description: '35+ years of combined experience. Master technician Dave Garcia specializes in Porsche and Mercedes-Benz. Your car is in expert hands.' },
        { icon: '⚙️', title: 'Comprehensive Services', description: 'Maintenance, repairs, performance tuning, and custom modifications. All Porsche models covered: 911, Boxster, Cayman, Cayenne, Macan, Panamera.' },
        { icon: '🔧', title: 'Advanced Equipment', description: 'State-of-the-art diagnostics and tuning equipment. Engine diagnostics, custom suspensions, and precision repairs with 12-month warranty.' },
        { icon: '✅', title: 'Quality Guaranteed', description: 'OEM-grade parts, no hidden fees, transparent pricing. 12-month/12,000-mile warranty on all services. We stand behind our work.' },
        { icon: '🎯', title: 'Performance Focused', description: 'Custom tuning tailored to your driving style. Optimize horsepower, torque, and handling for the ultimate driving experience.' },
        { icon: '💼', title: 'Professionalism', description: 'Clear communication, detailed pricing, and transparent service reports. We respect your car and your time.' }
    ];

    return (
        <section className="py-16 md:py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">Why Choose Hyperformance Garage?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <h3 className="text-xl font-bold text-[#c41e3a] mb-3 flex items-center gap-3"><span className="text-2xl">{feature.icon}</span> {feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Services Component
const Services: React.FC = () => {
    const servicesList = [
        { icon: '🛠️', title: 'Maintenance & Repair', description: 'Oil changes, fluid exchanges, brake service, electrical diagnostics, and complex engine repairs for all Porsche models.' },
        { icon: '⚡', title: 'Performance Tuning', description: 'Engine optimization, custom maps, exhaust upgrades, suspension tuning, and more. Maximize your Porsche\'s potential.' },
        { icon: '🔩', title: 'Specialized Work', description: 'IMS bearing upgrades, PDK fluid service, RMS seals, engine rebuilds, transmission service, and software updates.' },
        { icon: '🎨', title: 'Custom Modifications', description: 'Body kits, performance upgrades, interior enhancements, and custom builds tailored to your vision.' },
        { icon: '🔍', title: 'Diagnostics', description: 'Advanced engine diagnostics, electrical system analysis, and comprehensive inspections using latest equipment.' },
        { icon: '🛞', title: 'Suspension & Wheels', description: 'Custom suspension builds, wheel alignment, steering repair, and suspension tuning for optimal handling.' }
    ];

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">Our Services</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {servicesList.map((service, index) => (
                        <div key={index} className="bg-gray-100 p-6 rounded-md border-l-4 border-[#c41e3a]">
                            <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-3"><span className="text-xl">{service.icon}</span>{service.title}</h3>
                            <p className="text-gray-700 text-sm">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Trust By Numbers Component
const TrustByNumbers: React.FC = () => {
    const stats = [
        { value: '35+', label: 'Years of Combined Experience' },
        { value: '100%', label: 'Transparent Pricing, No Hidden Fees' },
        { value: '12mo', label: 'Warranty on All Services' },
        { value: '🏁', label: 'State-of-the-Art Facility' }
    ];

    return (
        <section className="bg-gray-900 text-white py-16 text-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold mb-10">By The Numbers</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index}>
                            <h3 className="text-4xl md:text-5xl font-bold text-[#c41e3a] mb-2">{stat.value}</h3>
                            <p className="text-gray-300">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Testimonials Component
const Testimonials: React.FC = () => {
    const testimonials = [
        {
            quote: "Dave and the team at Hyperformance are true professionals. They diagnosed an intermittent issue on my 911 that two other shops couldn't figure out. The transparency and expertise are second to none.",
            name: 'Michael S.',
            car: 'Porsche 911 GT3'
        },
        {
            quote: "I brought my M3 in for a custom tune and suspension setup. The difference is night and day. The car feels incredibly planted and the power delivery is so much smoother. Highly recommend!",
            name: 'Jessica L.',
            car: 'BMW M3 Competition'
        },
        {
            quote: "From a simple oil change to complex engine work on my classic Mercedes, I trust Hyperformance completely. Fair pricing, excellent communication, and impeccable workmanship every single time.",
            name: 'Robert P.',
            car: 'Mercedes-Benz 560SL'
        }
    ];

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">Hear From Our Valued Clients</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-gray-50 p-8 rounded-lg shadow-md border-l-4 border-[#c41e3a] flex flex-col">
                            <QuoteIcon className="h-10 w-10 text-gray-200 mb-4" />
                            <blockquote className="italic text-gray-700 leading-relaxed mb-6 flex-grow">
                                "{testimonial.quote}"
                            </blockquote>
                            <footer className="text-right">
                                <p className="font-bold text-gray-900">{testimonial.name}</p>
                                <p className="text-sm text-gray-500">{testimonial.car}</p>
                            </footer>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const vehicleData: { [key: string]: { [key: string]: string[] } } = {
    'Porsche': {
        '911': ['Carrera', 'Carrera S', 'Carrera 4S', 'GTS', 'Turbo', 'Turbo S', 'GT3', 'GT3 RS', 'Other'],
        '718 Boxster': ['Base', 'S', 'GTS 4.0', 'Spyder', 'Other'],
        '718 Cayman': ['Base', 'S', 'GTS 4.0', 'GT4', 'GT4 RS', 'Other'],
        'Panamera': ['Base', '4', '4S', 'GTS', 'Turbo S', 'Other'],
        'Macan': ['Base', 'T', 'S', 'GTS', 'Other'],
        'Cayenne': ['Base', 'S', 'GTS', 'Turbo', 'Turbo GT', 'Other'],
        'Taycan': ['Base', '4S', 'GTS', 'Turbo', 'Turbo S', 'Other'],
        'Other': ['Other']
    },
    'BMW': {
        '2 Series': ['228i', 'M235i', 'M240i', 'M2', 'Other'],
        '3 Series': ['320i', '328i', '330i', '335i', '340i', 'M3', 'Other'],
        '4 Series': ['428i', '430i', '435i', '440i', 'M4', 'Other'],
        '5 Series': ['528i', '530i', '535i', '540i', '550i', 'M5', 'Other'],
        '7 Series': ['740i', '750i', '760i', 'Alpina B7', 'Other'],
        'X1': ['sDrive28i', 'xDrive28i', 'Other'],
        'X3': ['sDrive30i', 'xDrive30i', 'M40i', 'X3 M', 'Other'],
        'X5': ['sDrive40i', 'xDrive40i', 'xDrive50i', 'M50i', 'X5 M', 'Other'],
        'X6': ['xDrive40i', 'M50i', 'X6 M', 'Other'],
        'Z4': ['sDrive30i', 'M40i', 'Other'],
        'Other': ['Other']
    },
    'Mercedes-Benz': {
        'C-Class': ['C300', 'C43 AMG', 'C63 AMG', 'Other'],
        'E-Class': ['E350', 'E450', 'E53 AMG', 'E63 AMG', 'Other'],
        'S-Class': ['S500', 'S580', 'S63 AMG', 'Maybach S580', 'Other'],
        'GLA': ['GLA250', 'GLA35 AMG', 'GLA45 AMG', 'Other'],
        'GLC': ['GLC300', 'GLC43 AMG', 'GLC63 AMG', 'Other'],
        'GLE': ['GLE350', 'GLE450', 'GLE580', 'GLE53 AMG', 'GLE63 AMG', 'Other'],
        'GLS': ['GLS450', 'GLS580', 'GLS63 AMG', 'Other'],
        'G-Class': ['G550', 'G63 AMG', 'Other'],
        'A-Class': ['A220', 'Other'],
        'CLA': ['CLA250', 'CLA35 AMG', 'CLA45 AMG', 'Other'],
        'SL-Class': ['SL55', 'SL63', 'Other'],
        'AMG GT': ['GT', 'GTS', 'GTC', 'GTR', 'Other'],
        'Other': ['Other']
    }
};

// Contact Component (CORRECTED LOGIC)
const Contact = forwardRef<HTMLElement>((props, ref: Ref<HTMLElement>) => {
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedMake, setSelectedMake] = useState('');
    const [selectedModel, setSelectedModel] = useState('');
    const formRef = useRef<HTMLFormElement>(null);

    const handleMakeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const make = event.target.value;
        setSelectedMake(make);
        setSelectedModel(''); 
    };

    const handleModelChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedModel(event.target.value);
    };

    // ----------------------------------------------------------------
    // CORE CHANGE: Using fetch() to hit the Cloud Function endpoint
    // ----------------------------------------------------------------
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        setSent(false);
        setError(null);

        const formData = new FormData(event.currentTarget);
        const formObject = Object.fromEntries(formData.entries());
        
        // Use the relative path defined in firebase.json rewrite rule
        const API_ENDPOINT = '/api/quote'; 

        try {
            const response = await fetch(API_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formObject),
            });

            if (!response.ok) {
                // Read the error message provided by the Cloud Function (e.g., Sheets failed)
                const errorText = await response.text(); 
                throw new Error(errorText || 'Server did not accept the request.');
            }

            setSent(true);
            formRef.current?.reset();
            setSelectedMake('');
            setSelectedModel('');
            
        } catch (err: any) {
            console.error('Error sending request to Cloud Function: ', err);
            // Display the error message to the user
            setError(err.message || 'Could not send request. Please try again later.'); 
        } finally {
            setLoading(false);
        }
    };

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: currentYear - 1979 }, (_, i) => currentYear - i);

    return (
        <section ref={ref} id="contact" className="py-16 md:py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">Ready to Upgrade Your Ride?</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div className="space-y-6">
                         <h3 className="text-2xl font-bold text-[#c41e3a]">Get In Touch</h3>
                         <div className="flex items-start gap-4">
                            <LocationPinIcon className="h-6 w-6 text-gray-700 mt-1"/>
                            <div>
                                <strong className="block text-gray-900">Location</strong>
                                <p className="text-gray-600">1041 Investment Blvd, Unit 157<br/>Apex, NC 27502</p>
                            </div>
                         </div>
                         <div className="flex items-start gap-4">
                            <ClockIcon className="h-6 w-6 text-gray-700 mt-1"/>
                            <div>
                                <strong className="block text-gray-900">Hours</strong>
                                <p className="text-gray-600">Monday – Friday: 9 AM – 5 PM<br/>Closed Weekends</p>
                            </div>
                         </div>
                         <div className="flex items-start gap-4">
                            <PhoneIcon className="h-6 w-6 text-gray-700 mt-1"/>
                            <div>
                                <strong className="block text-gray-900">Phone</strong>
                                <a href="tel:+19193725223" className="text-[#c41e3a] hover:underline">(919) 372-5223</a>
                            </div>
                         </div>
                         <div className="flex items-start gap-4">
                            <TextIcon className="h-6 w-6 text-gray-700 mt-1"/>
                            <div>
                                <strong className="block text-gray-900">Text</strong>
                                <a href="sms:+19194481506" className="text-[#c41e3a] hover:underline">(919) 448-1506</a>
                            </div>
                         </div>
                         <div className="flex items-start gap-4">
                            <MailIcon className="h-6 w-6 text-gray-700 mt-1"/>
                            <div>
                                <strong className="block text-gray-900">Email</strong>
                                <a href="mailto:jeffreyyauger@gmail.com" className="text-[#c41e3a] hover:underline">jeffreyyauger@gmail.com</a>
                            </div>
                         </div>
                         <div className="mt-6">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.571181611138!2d-78.86016868474088!3d35.7369329801928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89ac8df3f3244a0b%3A0x6b2b5a5b5b5b5b5b!2s1041%20Investment%20Blvd%20%23157%2C%20Apex%2C%20NC%2027502%2C%20USA!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                                width="100%" 
                                height="300" 
                                style={{border:0}} 
                                allowFullScreen={true} 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                                className="rounded-lg shadow-md"
                                title="Hyperformance Garage Location"
                            ></iframe>
                         </div>
                    </div>
                    <div className="bg-white p-8 rounded-lg shadow-md">
                        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                            <h3 className="text-2xl font-bold text-[#c41e3a]">Request a Quote</h3>
                            <fieldset disabled={loading}>
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                                    <input name="name" id="name" type="text" placeholder="Your Name" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c41e3a] focus:border-transparent outline-none transition disabled:bg-gray-100" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                    <input name="email" id="email" type="email" placeholder="Email Address" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c41e3a] focus:border-transparent outline-none transition disabled:bg-gray-100" />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                    <input name="phone" id="phone" type="tel" placeholder="Phone Number" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c41e3a] focus:border-transparent outline-none transition disabled:bg-gray-100" />
                                </div>
                                
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                                        <select name="year" id="year" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c41e3a] focus:border-transparent outline-none transition bg-white disabled:bg-gray-100">
                                            <option value="">Select Year</option>
                                            {years.map(year => <option key={year} value={year}>{year}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="make" className="block text-sm font-medium text-gray-700 mb-1">Make</label>
                                        <select name="make" id="make" required value={selectedMake} onChange={handleMakeChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c41e3a] focus:border-transparent outline-none transition bg-white disabled:bg-gray-100">
                                            <option value="">Select Make</option>
                                            {Object.keys(vehicleData).map(make => <option key={make} value={make}>{make}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="model" className="block text-sm font-medium text-gray-700 mb-1">Model</label>
                                        <select name="model" id="model" required value={selectedModel} onChange={handleModelChange} disabled={!selectedMake} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c41e3a] focus:border-transparent outline-none transition bg-white disabled:bg-gray-100 disabled:cursor-not-allowed">
                                            <option value="">Select Model</option>
                                            {selectedMake && vehicleData[selectedMake] && Object.keys(vehicleData[selectedMake]).map(model => (
                                                <option key={model} value={model}>{model}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="trim" className="block text-sm font-medium text-gray-700 mb-1">Trim</label>
                                        <select name="trim" id="trim" disabled={!selectedModel} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c41e3a] focus:border-transparent outline-none transition bg-white disabled:bg-gray-100 disabled:cursor-not-allowed">
                                            <option value="">Select Trim</option>
                                            {selectedMake && selectedModel && vehicleData[selectedMake][selectedModel] && vehicleData[selectedMake][selectedModel].map(trim => (
                                                <option key={trim} value={trim}>{trim}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Service Interested In</label>
                                    <select name="service" id="service" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c41e3a] focus:border-transparent outline-none transition bg-white disabled:bg-gray-100">
                                        <option value="">Select a service</option>
                                        <option value="Performance Tune">Performance Tune</option>
                                        <option value="Maintenance / Service">Maintenance / Service</option>
                                        <option value="Diagnostics">Diagnostics</option>
                                        <option value="Suspension / Brakes">Suspension / Brakes</option>
                                        <option value="Engine / Power">Engine / Power</option>
                                    </select>
                                </div>
                                
                                <div>
                                    <label htmlFor="schedule" className="block text-sm font-medium text-gray-700 mb-1">When would you like to schedule?</label>
                                    <select name="schedule" id="schedule" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c41e3a] focus:border-transparent outline-none transition bg-white disabled:bg-gray-100">
                                        <option value="">Select a timeframe</option>
                                        <option value="This week">This week</option>
                                        <option value="Next week">Next week</option>
                                        <option value="2-4 weeks">2-4 weeks</option>
                                        <option value="Just getting a quote">Just getting a quote</option>
                                    </select>
                                </div>
                                
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
                                    <textarea name="message" id="message" rows={4} placeholder="Tell us about your vehicle and what you're looking to do..." className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#c41e3a] focus:border-transparent outline-none transition min-h-[120px] resize-y disabled:bg-gray-100"></textarea>
                                </div>
                            </fieldset>
                            
                            <button type="submit" disabled={loading} className="w-full bg-[#c41e3a] hover:bg-[#a01729] text-white py-3 px-8 rounded-md font-bold text-lg transition-colors shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center">
                                {loading ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Sending...
                                    </>
                                ) : 'Send Quote Request'}
                            </button>

                            <div className="mt-4 text-center h-6">
                                {sent && <p className="text-green-600 font-semibold flex items-center justify-center gap-2"><CheckCircleIcon className="h-5 w-5"/>Your request was sent successfully!</p>}
                                {error && <p className="text-red-600 font-semibold flex items-center justify-center gap-2"><ExclamationCircleIcon className="h-5 w-5"/>{error}</p>}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
});

// Footer Component
const Footer: React.FC = () => (
    <footer className="bg-black text-white py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p className="text-sm text-gray-400">© {new Date().getFullYear()} Hyperformance Garage. All rights reserved. | Porsche, BMW, Mercedes-Benz, Audi Repair & Tuning | Apex, NC</p>
            <div className="flex gap-4">
                <a href="https://www.facebook.com/HyperformanceGarage/" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook" className="text-gray-400 hover:text-white transition-colors">
                    <FacebookIcon className="h-6 w-6" />
                </a>
            </div>
        </div>
    </footer>
);

// Main App Component
export default function App() {
    const contactRef = useRef<HTMLElement>(null);
    const handleCtaClick = () => {
        contactRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="bg-white text-gray-800 font-sans">
            <Header />
            <main>
                <Hero onCtaClick={handleCtaClick} />
                <WhyChooseUs />
                <Services />
                <TrustByNumbers />
                <Testimonials />
                <Contact ref={contactRef} />
            </main>
            <Footer />
        </div>
    );
}