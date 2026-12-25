// Every entry appears in the archive. Set featured to false for archive only.
// Cards follow this list in order. Use page: null until a detail page exists.
// Paths start at the portfolio root. Copy any entry and assign a unique id.
// Optional year and role fields appear only in the archive.
const portfolioProjects = [
    {
        id: "f450",
        title: "F450-Vision Drone",
        featured: true,
        page: "projects/f450-vision.html",
        categories: ["Embedded Systems", "AI"],
        images: [{"src": "assets/projects/f450-vision/f450-vision-hero.webp", "alt": "F450-Vision Drone with RGB and thermal imaging sensors", "type": "photo"}],
        description: "Custom-built quadcopter integrating a YOLOv8n convolutional neural network (CNN) with RGB and thermal sensor fusion for real-time person detection and tracking. Onboard processing using a Raspberry Pi 5 enabled supervised autonomous takeoff, hovering, target-oriented yaw control, and landing through a Pixhawk flight controller.",
        tags: ["Computer Vision", "Embedded AI", "Sensor Fusion", "Robotics"]
    },
    {
        id: "magnetometer",
        title: "3-Axis Magnetometer",
        featured: true,
        page: "projects/magnetometer.html",
        categories: ["Research", "Embedded Systems"],
        images: [{"src": "assets/projects/magnetometer/magnetometer-hero.jpg", "alt": "3-axis magnetometer system", "type": "photo"}],
        description: "Custom magnetic-field measurement system combining analog electronics, PCB design, a 16-bit ADC, embedded firmware, and Python-based data acquisition.",
        tags: ["PCB Design", "Embedded", "Python"],
        credit: "Collaborative undergraduate research conducted with Cameron Gidlund under the mentorship of Dr. Paul Bloom at North Central College."
    },
    {
        id: "swoolly",
        title: "Swoolly",
        featured: false,
        page: null,
        categories: ["Software"],
        images: [{"src": "assets/projects/swoolly/swoolly-input.PNG", "alt": "Swoolly nutrition tracking dashboard", "type": ""}, {"src": "assets/projects/swoolly/swoolly-hero.PNG", "alt": "Swoolly workout program dashboard", "type": ""}],
        description: "Native iOS nutrition and workout tracking application with persistent food and exercise logs, progress visualization, workout programming, and historical performance data.",
        tags: ["SwiftUI", "SwiftData", "iOS"]
    },
    {
        id: "graph-miner",
        title: "Genetic Graph Miner",
        featured: true,
        page: "projects/graph-miner.html",
        categories: ["AI", "Software"],
        images: [{"src": "assets/projects/graph-miner/graph-miner-hero.png", "alt": "Genetic graph miner visualizing an optimized connected graph", "type": "screenshot"}],
        description: "Genetic search application that evolves candidate graph solutions to connect required nodes while minimizing edge cost, with interactive visualization and automated experiment runs.",
        tags: ["Genetic Algorithms", "Python", "Optimization"]
    },
    {
        id: "audio-guestbook",
        title: "Audio Guestbook",
        featured: false,
        page: null,
        categories: ["Embedded Systems"],
        images: [{"src": "assets/projects/audio-guestbook/audio-guestbook-hero.JPG", "alt": "Telephone audio guestbook", "type": "photo"}],
        description: "Custom telephone-based audio guestbook using an ESP32, audio codec, microSD storage, and embedded audio recording and playback.",
        tags: ["ESP32", "Embedded Audio", "I2S"]
    },
    {
        id: "poker-agent",
        title: "Adaptive Poker Agent",
        featured: true,
        page: "projects/poker-agent.html",
        categories: ["AI", "Software"],
        images: [{"src": "assets/projects/poker-agent/poker-agent-hero.png", "alt": "Adaptive poker agent interface", "type": "screenshot"}],
        description: "AI-driven poker game using probability, expected utility, behavioral modeling, and adaptive decision making.",
        tags: ["AI", "Python", "Probability"]
    }
];
