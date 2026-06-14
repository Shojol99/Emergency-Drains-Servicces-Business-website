import { 
  Droplets, 
  Search, 
  ShieldCheck, 
  Clock, 
  Phone, 
  MapPin, 
  Wrench, 
  Zap, 
  Camera,
  CheckCircle2
} from 'lucide-react';

export const PHONE_NUMBER = "0208 123 4567";
export const PHONE_HREF = "tel:02081234567";

export const SERVICES = [
  {
    id: 'blocked-drains',
    title: 'Blocked Drains',
    description: 'Fast and effective clearance of blocked drains for homes and businesses.',
    icon: Droplets,
    longDescription: 'Our expert team uses high-pressure water jetting and advanced tools to clear even the most stubborn blockages. We ensure your drainage system is flowing freely in no time.',
    features: ['24/7 Emergency Service', 'Fixed Price Guarantee', 'No Call Out Fee']
  },
  {
    id: 'drain-jetting',
    title: 'Drain Jetting',
    description: 'High-pressure water jetting to clear debris, fat, and scale from your pipes.',
    icon: Zap,
    longDescription: 'High-pressure water jetting is the most effective way to clean drains and remove tough blockages. It clears grease, silt, and scale, restoring your pipes to full capacity.',
    features: ['Powerful Equipment', 'Eco-Friendly Method', 'Preventative Maintenance']
  },
  {
    id: 'cctv-surveys',
    title: 'CCTV Drain Surveys',
    description: 'Advanced camera inspections to identify structural issues and root causes.',
    icon: Camera,
    longDescription: 'Using state-of-the-art CCTV technology, we can see exactly what is happening inside your drains without any digging. Perfect for pre-purchase surveys or diagnosing recurring issues.',
    features: ['Detailed Reports', 'HD Footage', 'Expert Analysis']
  },
  {
    id: 'general-plumbing',
    title: 'General Plumbing',
    description: 'From leaky taps to burst pipes, we handle all your plumbing needs.',
    icon: Wrench,
    longDescription: 'Our licensed plumbers are experienced in all aspects of domestic and commercial plumbing. We provide reliable repairs and installations with a focus on quality.',
    features: ['Licensed Plumbers', 'All Work Guaranteed', 'Fast Response']
  },
  {
    id: 'emergency-response',
    title: 'Emergency Response 24/7',
    description: 'Rapid response for drainage and plumbing emergencies, day or night.',
    icon: Clock,
    longDescription: 'We understand that drainage emergencies can happen at any time. That is why we offer a 24/7 rapid response service across Southwark to minimize damage and stress.',
    features: ['60 Minute Arrival', 'Available 365 Days', 'Emergency Specialists']
  }
];

export const LOCATIONS = [
  { id: 'se1', name: 'Southwark & Bankside', postcode: 'SE1' },
  { id: 'se5', name: 'Camberwell', postcode: 'SE5' },
  { id: 'se11', name: 'Kennington', postcode: 'SE11' },
  { id: 'se15', name: 'Peckham', postcode: 'SE15' },
  { id: 'se16', name: 'Rotherhithe & Bermondsey', postcode: 'SE16' },
  { id: 'se17', name: 'Walworth & Elephant & Castle', postcode: 'SE17' },
  { id: 'se19', name: 'Upper Norwood', postcode: 'SE19' },
  { id: 'se21', name: 'Dulwich', postcode: 'SE21' },
  { id: 'se22', name: 'East Dulwich', postcode: 'SE22' },
  { id: 'se24', name: 'Herne Hill', postcode: 'SE24' },
  { id: 'se26', name: 'Sydenham', postcode: 'SE26' }
];

export const BLOG_POSTS = [
  {
    id: 'how-to-prevent-blocked-drains',
    title: '5 Simple Ways to Prevent Blocked Drains',
    excerpt: 'Prevention is better than cure. Learn how to keep your drains flowing freely with these simple tips.',
    date: '2024-03-15',
    content: 'Blocked drains can be a nightmare. Here are 5 tips to avoid them: 1. Don\'t pour grease down the sink. 2. Use hair catchers in the shower. 3. Avoid flushing wipes. 4. Clean your drains regularly with hot water. 5. Be mindful of what goes down the toilet.'
  },
  {
    id: 'benefits-of-cctv-surveys',
    title: 'Why You Need a CCTV Drain Survey Before Buying a House',
    excerpt: 'Don\'t inherit someone else\'s drainage problems. A CCTV survey can save you thousands in the long run.',
    date: '2024-03-10',
    content: 'Buying a home is a huge investment. A CCTV drain survey ensures there are no hidden structural issues, root ingress, or collapsed pipes that could cost you a fortune later.'
  },
  {
    id: 'emergency-plumbing-tips',
    title: 'What to Do in a Plumbing Emergency',
    excerpt: 'Stay calm and follow these steps to minimize damage while waiting for our emergency plumber.',
    date: '2024-03-05',
    content: 'In a plumbing emergency: 1. Turn off the main water supply. 2. Switch off the electricity if near water. 3. Open faucets to drain remaining water. 4. Call Southwark Drain Rescue immediately.'
  },
  {
    id: 'drain-jetting-vs-rodding',
    title: 'Drain Jetting vs. Rodding: Which is Better?',
    excerpt: 'We compare the two most common methods for clearing blocked drains to help you decide.',
    date: '2024-02-28',
    content: 'Rodding is good for simple blockages, but jetting is far superior for cleaning the entire pipe and removing stubborn grease or scale. Jetting is also safer for older pipes when done by professionals.'
  },
  {
    id: 'signs-of-collapsed-drain',
    title: '5 Signs You Have a Collapsed Drain',
    excerpt: 'A collapsed drain is a serious issue. Learn the warning signs before it causes structural damage.',
    date: '2024-02-20',
    content: 'Signs of a collapsed drain include: 1. Persistent blockages. 2. Foul smells. 3. Damp patches on walls. 4. Subsidence or cracks in the ground. 5. Sewage backups.'
  }
];
