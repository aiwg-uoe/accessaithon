import { assetsPath } from './paths.js';
export const experienceData = [
  {
    id: 1,
    title: "Walk to Office Table",
    // category: "Vision",
    type: "video",
    color: "text-violet-800",
    bg: "bg-violet-50",
    gradient: "from-black/80 to-transparent",
    youtubeId: "RX6lmcbpprA",
    content: "How can blind people navigate in public?"
  },
  {
    id: 2,
    title: "What is Autism?",
    // category: "Literacy",
    type: "video",
    color: "text-violet-800",
    bg: "bg-violet-50",
    gradient: "from-black/80 to-transparent",
    youtubeId: "bRL7M5oGT6Q",
    content: "This lesson covers what autism is (from a neurodiversity affirming lens) for teachers to use with students learning about what it's like to be autistic during autism acceptance and awareness month (or any time of the year). This video was created by an Autistic Teacher and uses identity first language because being autistic is not a shameful thing! This Neurodiversity-affirming video is meant to help students across a wide range of abilities and ages, but all graphics remain age appropriate for older students and adults. You can slow down, speed up, or pause the video to further differentiate :) "
  },
  {
    id: 3,
    title: "The Button is Important",
    // category: "Motor",
    type: "video",
    color: "text-violet-800",
    bg: "bg-violet-50",
    gradient: "from-black/80 to-transparent",
    youtubeId: "4j8F8EhOlAo",
    content: "Why accessible door buttons are important?"
  },
  {
    id: 4,
    title: "Hearing Loss Simulation - What's It Like?",
    // category: "Hearing",
    type: "video",
    color: "text-violet-800",
    bg: "bg-violet-50",
    gradient: "from-black/80 to-transparent",
    youtubeId: "PbBZjT7nuoA",
    content: "Understanding hearing loss is more complex than you might imagine. Hearing loss is rarely just the loss of amplification (volume). It more commonly affects intelligibility and clarity. In order to simulate the different levels of hearing loss (mild, moderate, severe, profound), we have produced a video to demonstrate what a simple restaurant conversation could sound like to a hearing impaired individual."
  },
  {
    id: 5,
    title: "How people with Disabilities Use Digital Technology",
    // category: "Cognitive",
    type: "video",
    color: "text-violet-800",
    bg: "bg-violet-50",
    gradient: "from-black/80 to-transparent",
    youtubeId: "Ie-RaV7UTCU",
    content: "Stefan, student with attention deficit hyperactivity disorder and dyslexia."
  },
  {
    id: 6,
    title: "Voice Control Demonstration with Mary",
    // category: "Motor",
    type: "video",
    color: "text-violet-800",
    bg: "bg-violet-50",
    gradient: "from-black/80 to-transparent",
    youtubeId: "wQMftjnd-cg",
    content: "Voice control technology is commonly used by people with physical and/or motor disabilities. It allows people to control digital devices by using their voice rather than using a keyboard, mouse or touch screen. \nYou might be familiar with other forms of voice control technology like Google Home and Siri, that are widely used by people with and without disability to help with day-to-day tasks"
  }
];

// Re-structured Schedule Data with Location & Streaming
export const scheduleData = [
  {
    type: 'event-day',
    date: "2 Feb 2026",
    title: "Opening Event",
    events: [
      {
        time: "11:00",
        title: "Welcome & Overview",
        desc: "Speakers: Dr Helen Hastie & Dr Aurora Constantin",
        location: "Informatics Forum, G.07",
        streaming: "https://teams.microsoft.com/l/meetup-join/19%3ameeting_YjUxYWEwMjAtNWFlNy00MWU5LWE0YjQtMGNkNDhlNzcxNDQ5%40thread.v2/0?context=%7b%22Tid%22%3a%222e9f06b0-1669-4589-8789-10a06934dc61%22%2c%22Oid%22%3a%225108fb5a-7862-4682-8e95-7623bb161cfc%22%7d"
      },
      {
        time: "11:20",
        title: "Talk: Accessibility in Industry and Research",
        desc: "Speakers: Heather Hepburn (Skyscanner), Christopher Patnoe (Google), Aishee Das (UoE Alumna)",
        location: "Informatics Forum, G.07",
        streaming: "https://teams.microsoft.com/l/meetup-join/19%3ameeting_YjUxYWEwMjAtNWFlNy00MWU5LWE0YjQtMGNkNDhlNzcxNDQ5%40thread.v2/0?context=%7b%22Tid%22%3a%222e9f06b0-1669-4589-8789-10a06934dc61%22%2c%22Oid%22%3a%225108fb5a-7862-4682-8e95-7623bb161cfc%22%7d"
      },
      {
        time: "12:10",
        title: "Talk: Accessibility in Everyday Life",
        desc: "Speakers: Real-world examples demonstrating the impact of technology.",
        location: "Informatics Forum, G.07",
        streaming: "https://teams.microsoft.com/l/meetup-join/19%3ameeting_YjUxYWEwMjAtNWFlNy00MWU5LWE0YjQtMGNkNDhlNzcxNDQ5%40thread.v2/0?context=%7b%22Tid%22%3a%222e9f06b0-1669-4589-8789-10a06934dc61%22%2c%22Oid%22%3a%225108fb5a-7862-4682-8e95-7623bb161cfc%22%7d"
      },
      {
        time: "13:00",
        title: "Lunch and Networking",
        desc: "Network with other participants and explore demo stations with tools that simulate different challenges.",
        location: "Informatics Forum, G.02"
      },
      // { 
      //   time: "14:00", 
      //   title: "Workshop: Reflection & Ideation", 
      //   desc: "Brainstorming session.",
      //   location: "Informatics Forum, G.07"
      // }
    ]
  },
  {
    type: 'phase',
    date: "Until 5 Feb 2026",
    title: "Team Formation & Registration",
    desc: "Students form teams and register their participation.",
    // action: {
    //   label: "Register Your Team (MS Form)",
    //   url: "https://forms.office.com/Pages/ResponsePage.aspx?id=sAafLmkWiUWHiRCgaTTcYVr7CFFieIJGjpV2I7sWHPxURUcyMFFSQTVRRkxPSDhHM1c4SE0zQUpUSC4u"
    // },
    deadline: {
      time: "5 Feb 2026, 12:00 (Noon), UK Time",
      label: "Registration Deadline"
    }
  },
  {
    type: 'phase',
    date: "9 - 23 Feb 2026",
    title: "Design & Development",
    desc: "The core hacking period. Teams design and develop a technology-based solution with a prototype application",
    // action: {
    //   label: "Submit Your Prototype",
    //   url: "https://forms.office.com/pages/responsepage.aspx?id=sAafLmkWiUWHiRCgaTTcYVr7CFFieIJGjpV2I7sWHPxUQkZPS01VOTlJUENUNE9HVlREOUY4V0pUMS4u&route=shorturl"
    // },
    deadline: {
      time: "23 Feb 2026, 12:00 (Noon), UK Time",
      label: "Submission Deadline"
    }
  },
  {
    type: 'event-day',
    date: "23 - 27 Feb 2026",
    title: "Assessment & Shortlisting",
    events: [
      { time: "Various", title: "Judges Review", desc: "Projects are evaluated by a panel of judges including academics and company representatives." },
      { time: "27 Feb", title: "Shortlist Announcement", desc: "Shortlisted teams announced for final presentations." }
    ]
  },
  {
    type: 'event-day',
    date: "2 Mar 2026",
    title: "Closing & Awards Ceremony",
    events: [
      {
        time: "11:00",
        title: "Final Presentations",
        desc: "Shortlisted teams present their projects and get feedback from judges.",
        location: "Informatics Forum, G.07",
        streaming: "https://teams.microsoft.com/l/meetup-join/19%3ameeting_YjQ1NGIwMDktYWY5OC00MzdhLWIzNzMtNjhkYTJlMjllZDcx%40thread.v2/0?context=%7b%22Tid%22%3a%222e9f06b0-1669-4589-8789-10a06934dc61%22%2c%22Oid%22%3a%225108fb5a-7862-4682-8e95-7623bb161cfc%22%7d"
      },
      // { 
      //   time: "12:30", 
      //   title: "Winners Announced", 
      //   desc: "Prize giving ceremony.",
      //   location: "Informatics Forum, G.07",
      //   streaming: "#"
      // },
      {
        time: "13:00",
        title: "Lunch and Networking",
        desc: "Opportunity for participants to connect with mentors, industry leaders, and accessibility advocates.",
        location: "Informatics Forum, G.02",
        // streaming: "#"
      }
    ]
  },
];

export const eventPhotoData = [
  { src: assetsPath + "photos/img4.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img7.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img5.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img6.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img8.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img9.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img10.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img11.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img12.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img13.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img14.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img15.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img16.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img17.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img18.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img19.jpeg", alt: "Teamwork and collaboration" },
  { src: assetsPath + "photos/img1.jpg", alt: "Sharing real experiences" },
  { src: assetsPath + "photos/img3.jpeg", alt: "Organiser introduces the hackathon" },
  { src: assetsPath + "photos/img2.jpg", alt: "Sharing real experiences" },
];
