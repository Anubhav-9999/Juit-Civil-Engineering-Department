const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;
const CONTACTS_FILE = path.join(__dirname, 'data', 'contacts.json');
const DATA_DIR = path.join(__dirname, 'data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Helper functions
function readContacts() {
  try {
    if (fs.existsSync(CONTACTS_FILE)) {
      const data = fs.readFileSync(CONTACTS_FILE, 'utf8');
      return JSON.parse(data);
    }
    return [];
  } catch (err) {
    return [];
  }
}

function writeContacts(arr) {
  fs.writeFileSync(CONTACTS_FILE, JSON.stringify(arr, null, 2));
}

// API: Department Information
app.get('/api/info', (req, res) => {
  const info = {
    name: 'Department of Civil Engineering',
    university: 'Jaypee University of Information Technology',
    about: 'The Department of Civil Engineering at Jaypee University is committed to excellence in teaching, research, and innovation. We offer comprehensive programs that prepare students for successful careers in civil engineering, infrastructure development, and sustainable construction practices. Our department focuses on cutting-edge research in structural engineering, geotechnical engineering, water resources, transportation systems, and environmental engineering.',
    mission: 'To provide world-class education and research opportunities in civil engineering, fostering innovation and preparing students to address global infrastructure challenges.',
    vision: 'To be a leading center of excellence in civil engineering education and research, recognized nationally and internationally for our contributions to sustainable infrastructure development.',
    contactEmail: 'ce-dept@jaypee.edu',
    phone: '+91-120-2594200',
    address: 'Jaypee University of Information Technology, A-10, Sector-62, Noida, Uttar Pradesh 201309, India',
    established: '2001',
    accreditation: 'NAAC Accredited, NBA Accredited Programs'
  };
  res.json(info);
});

// API: Programs
app.get('/api/programs', (req, res) => {
  const programs = [
    {
      id: 1,
      name: 'B.Tech in Civil Engineering',
      duration: '4 Years',
      description: 'Comprehensive undergraduate program covering all aspects of civil engineering including structures, geotechnics, water resources, and transportation.',
      intake: 60
    },
    {
      id: 2,
      name: 'M.Tech in Structural Engineering',
      duration: '2 Years',
      description: 'Advanced program focusing on analysis, design, and optimization of structures using modern computational methods.',
      intake: 30
    },
    {
      id: 3,
      name: 'M.Tech in Geotechnical Engineering',
      duration: '2 Years',
      description: 'Specialized program in soil mechanics, foundation engineering, and slope stability analysis.',
      intake: 30
    },
    {
      id: 4,
      name: 'Ph.D. in Civil Engineering',
      duration: '3-5 Years',
      description: 'Research-oriented program for advanced studies in various specializations of civil engineering.',
      intake: 'Variable'
    }
  ];
  res.json(programs);
});

// API: Faculty
app.get('/api/faculty', (req, res) => {
  const faculty = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      designation: 'Professor & Head of Department',
      qualification: 'Ph.D. (IIT Delhi)',
      specialization: 'Structural Engineering, Earthquake Engineering',
      email: 'rajesh.kumar@jaypee.edu',
      image: '/images/faculty/default.jpg'
    },
    {
      id: 2,
      name: 'Dr. Priya Sharma',
      designation: 'Professor',
      qualification: 'Ph.D. (IIT Kanpur)',
      specialization: 'Geotechnical Engineering, Soil Mechanics',
      email: 'priya.sharma@jaypee.edu',
      image: '/images/faculty/default.jpg'
    },
    {
      id: 3,
      name: 'Dr. Amit Verma',
      designation: 'Associate Professor',
      qualification: 'Ph.D. (IIT Roorkee)',
      specialization: 'Water Resources Engineering, Hydrology',
      email: 'amit.verma@jaypee.edu',
      image: '/images/faculty/default.jpg'
    },
    {
      id: 4,
      name: 'Dr. Sneha Patel',
      designation: 'Associate Professor',
      qualification: 'Ph.D. (NIT Surathkal)',
      specialization: 'Transportation Engineering, Traffic Planning',
      email: 'sneha.patel@jaypee.edu',
      image: '/images/faculty/default.jpg'
    },
    {
      id: 5,
      name: 'Dr. Vikram Singh',
      designation: 'Assistant Professor',
      qualification: 'Ph.D. (IIT Bombay)',
      specialization: 'Environmental Engineering, Waste Management',
      email: 'vikram.singh@jaypee.edu',
      image: '/images/faculty/default.jpg'
    },
    {
      id: 6,
      name: 'Dr. Anjali Mehta',
      designation: 'Assistant Professor',
      qualification: 'Ph.D. (IIT Madras)',
      specialization: 'Construction Management, Project Planning',
      email: 'anjali.mehta@jaypee.edu',
      image: '/images/faculty/default.jpg'
    }
  ];
  res.json(faculty);
});

// API: Research Areas
app.get('/api/research', (req, res) => {
  const research = [
    {
      id: 1,
      title: 'Smart Infrastructure Monitoring',
      description: 'IoT-based structural health monitoring systems for bridges and buildings using sensors and AI.',
      status: 'Ongoing',
      funding: 'DST, Government of India'
    },
    {
      id: 2,
      title: 'Sustainable Construction Materials',
      description: 'Development of eco-friendly construction materials using industrial waste and recycled aggregates.',
      status: 'Ongoing',
      funding: 'Industry Collaboration'
    },
    {
      id: 3,
      title: 'Flood Risk Assessment and Management',
      description: 'Hydrological modeling and floodplain mapping using GIS and remote sensing technologies.',
      status: 'Ongoing',
      funding: 'Ministry of Water Resources'
    },
    {
      id: 4,
      title: 'Seismic Retrofitting of Structures',
      description: 'Advanced techniques for strengthening existing structures against earthquake forces.',
      status: 'Completed',
      funding: 'UGC'
    },
    {
      id: 5,
      title: 'Wastewater Treatment Optimization',
      description: 'Machine learning applications for optimizing wastewater treatment processes.',
      status: 'Ongoing',
      funding: 'CSIR'
    },
    {
      id: 6,
      title: 'Smart Transportation Systems',
      description: 'Intelligent traffic management systems using real-time data and predictive analytics.',
      status: 'Ongoing',
      funding: 'Ministry of Road Transport'
    }
  ];
  res.json(research);
});

// API: Projects
app.get('/api/projects', (req, res) => {
  const projects = [
    {
      id: 1,
      title: 'Smart Bridge Monitoring System',
      summary: 'IoT-based structural health monitoring for bridges with real-time data analysis and predictive maintenance.',
      category: 'Infrastructure',
      year: '2024'
    },
    {
      id: 2,
      title: 'Wastewater Treatment Optimization',
      summary: 'Optimization of treatment processes using machine learning algorithms for improved efficiency.',
      category: 'Environmental',
      year: '2023'
    },
    {
      id: 3,
      title: 'Flood Risk Analysis and Mapping',
      summary: 'Comprehensive hydrologic modeling and floodplain mapping for urban areas.',
      category: 'Water Resources',
      year: '2024'
    },
    {
      id: 4,
      title: 'Green Building Materials',
      summary: 'Development of sustainable construction materials from industrial waste.',
      category: 'Materials',
      year: '2023'
    },
    {
      id: 5,
      title: 'Traffic Flow Optimization',
      summary: 'AI-based traffic management system for smart cities.',
      category: 'Transportation',
      year: '2024'
    }
  ];
  res.json(projects);
});

// API: News/Announcements
app.get('/api/news', (req, res) => {
  const news = [
    {
      id: 1,
      title: 'Department Achieves NBA Accreditation',
      date: '2024-01-15',
      content: 'The Civil Engineering Department has successfully received NBA accreditation for all undergraduate programs.'
    },
    {
      id: 2,
      title: 'New Research Lab Inaugurated',
      date: '2024-02-20',
      content: 'State-of-the-art Structural Testing Laboratory inaugurated with advanced equipment for research and teaching.'
    },
    {
      id: 3,
      title: 'Industry Collaboration MoU Signed',
      date: '2024-03-10',
      content: 'Department signs MoU with leading construction companies for student internships and research collaboration.'
    },
    {
      id: 4,
      title: 'Student Wins National Competition',
      date: '2024-04-05',
      content: 'Our student team secured first position in the National Civil Engineering Design Competition held at IIT Delhi.'
    }
  ];
  res.json(news);
});

// API: Laboratories
app.get('/api/labs', (req, res) => {
  const labs = [
    {
      id: 1,
      name: 'Structural Engineering Laboratory',
      description: 'Equipped with universal testing machines, impact testing equipment, and advanced structural analysis software.',
      capacity: 40
    },
    {
      id: 2,
      name: 'Geotechnical Engineering Laboratory',
      description: 'Comprehensive soil testing facilities including triaxial, direct shear, and consolidation test apparatus.',
      capacity: 30
    },
    {
      id: 3,
      name: 'Hydraulics and Water Resources Laboratory',
      description: 'Flow measurement equipment, open channel flumes, and hydraulic modeling facilities.',
      capacity: 35
    },
    {
      id: 4,
      name: 'Concrete Technology Laboratory',
      description: 'Mix design, strength testing, and durability assessment of concrete and construction materials.',
      capacity: 30
    },
    {
      id: 5,
      name: 'Environmental Engineering Laboratory',
      description: 'Water and wastewater analysis, air quality monitoring, and environmental impact assessment tools.',
      capacity: 25
    },
    {
      id: 6,
      name: 'Transportation Engineering Laboratory',
      description: 'Pavement testing, traffic analysis software, and transportation planning tools.',
      capacity: 30
    }
  ];
  res.json(labs);
});

// API: Contact Form Submission
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required' });
  }

  const contacts = readContacts();
  const newContact = {
    id: Date.now(),
    name,
    email,
    subject: subject || '',
    message,
    createdAt: new Date().toISOString()
  };
  
  contacts.push(newContact);
  writeContacts(contacts);

  res.json({ 
    success: true, 
    message: 'Thank you for contacting us! We will get back to you soon.', 
    contact: newContact 
  });
});

// API: Get all contacts (for admin purposes)
app.get('/api/contacts', (req, res) => {
  const contacts = readContacts();
  res.json(contacts);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Fallback to index.html for client-side routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📁 Data directory: ${DATA_DIR}`);
});
