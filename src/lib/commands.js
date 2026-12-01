export const quickCommands = [
    { label: "about", command: "whoami" },
    { label: "education", command: "edu-logs" },
    { label: "work", command: "exp compose up" },
    { label: "projects", command: "cd projects" },
    { label: "skills", command: "sudo apt skills" },
    { label: "profiles", command: "npm get coding-profiles" },
    { label: "contact", command: "git contact" },
    { label: "resume", command: "resume --fetch" },
    { label: "clear", command: "clear" },
];

export const commandsDesc = new Map([
    ["nameiz", "Print author name."],
    ["whoami", "Show quick intro of Puneeth."],
    ["edu-logs", "List education details."],
    ["exp compose up", "Show work experience."],
    ["git contact", "Show contact info."],
    ["npm get coding-profiles", "Fetch coding profiles."],
    ["sudo apt skills", "Display technical skills."],
    ["cd projects", "Open projects directory."],
    ["resume --fetch", "Download or view resume."],
    ["clear", "Clear terminal screen."],
]);

export const projectsMap = new Map([
    [
        "codebite",
        "\t----------------------\n" +
        "\t CodeBite - OnlineIDE\n" +
        "\t----------------------\n" +
        "\t CodeBite Is An OnlineIDE with AI Integrated, where user can run code in browser directly without installing any package.It features AI integration for coding assistance and supports saving, updating, and deleting your files.It is build for the speed and simplicity.No Downloads,No Setup,just code and run.\n" +
        "Live Demo : <a href='https://codebite-onlineide-puneeth.vercel.app' target='_blank' class='text-blue-400 underline'>CodeBite</a>\n" +
        "GitHub : <a href='https://github.com/nameispuneeth/OnlineIDE' target='_blank' class='text-blue-400 underline'>CodeBite</a>\n" +
        "Features : \n\t> Real Time Code Execution With I/O Operations.\n\t> Supports Upto 7 Languages.\n\t> AI-Powered Coding Assistance.\n\t> Save,Update,Download and Delete Files.\n\t> User authentication & security using JWT and bcrypt\n\t> Clean & Minimal Interface\n" +
        "TechStack : \n\t Frontend : ReactJS,TailWind CSS \n\t Backend : Node.js,Express.js\n\t Authentication and Email : JWT,Bcrypt,NodeMailer \n\t DataBase : MongoDB \n\t Code Execution : Judge0 API",
    ],
    [
        "civiq",
        "\t------------------------------\n" +
        "\t Civiq - Issue Reporting App\n" +
        "\t------------------------------\n" +
        "-> Civiq is a web app to report civic issues like potholes, garbage, and other public concerns.\n" +
        "-> Users can submit issues with images and auto-captured location (longitude & latitude).\n" +
        "-> And admin can assign these issues to respective department employees and changes status from pending to inprogress.\n" +
        "-> Then these employees finish their alloted issues and updates admin where he again chnages status from inprogress to completed.\n" +
        "-> Issues move through states: Pending → InProgress → Finished, with role-based control.\n\n" +
        "Team Project : Puneeth (Backend + Some Frontend), Jaweed (Most Frontend)\n" +
        "Live Demo : <a href='https://civiqconnectbypj.vercel.app/' target='_blank' class='text-blue-400 underline'>Civiq</a>\n" +
        "Github : <a href='https://github.com/nameispuneeth/Hackathon' target='_blank' class='text-blue-400 underline'>Civiq</a>\n" +
        "Features : \n" +
        "\t> User can report issues with images and location\n" +
        "\t> Admin can assign issues to employees and approve completion\n" +
        "\t> Employees can view assigned issues and mark them finished\n" +
        "\t> Users can rate issues after completion\n" +
        "\t> Admin has analytics & filtering of issues by status\n" +
        "\t> Admin can manage employees and departments\n" +
        "\t> Role-based access control and secure login with JWT\n" +
        "TechStack : \n" +
        "\t Frontend : ReactJS, Tailwind CSS, Material UI\n" +
        "\t Backend : Node.js, Express.js\n" +
        "\t Database : MongoDB\n" +
        "\t APIs : GeoLocation API For auto-location, Cloudinary API For Image upload & preview\n" +
        "Future Enhancements : \n" +
        "-> Integrating AI to set a priority to issues where admin can assign based on the priority.\n" +
        "-> Adding Chat Feature Between Admin and Employee",
    ],
    [
        "anonmes",
        "\t-----------------------------------\n" +
        "\t AnonMes - Secret Messaging Platform\n" +
        "\t-----------------------------------\n" +
        "-> AnonMes is a platform that generates a unique URL for each user.\n" +
        "-> Anyone with this URL can send secret messages to the user anonymously.\n" +
        "-> Real-time message delivery is implemented using WebSockets.\n" +
        "-> Users can copy and share their unique link easily.\n" +
        "-> Supports both normal email/password authentication and Google authentication.\n" +
        "-> Users have full control over their anonymous link settings.\n\n" +
        "Live Demo : <a href='https://anon-mes.vercel.app/' target='_blank' class='text-blue-400 underline'>AnonMes</a>\n" +
        "Github : <a href='https://github.com/nameispuneeth/AnonMes' target='_blank' class='text-blue-400 underline'>AnonMes</a>\n" +
        "Features : \n" +
        "\t> Unique anonymous URL generation for each user\n" +
        "\t> Send secret messages without revealing sender identity\n" +
        "\t> Real-time message updates using WebSockets\n" +
        "\t> Email/Password authentication and Google OAuth\n" +
        "\t> Copy & share anonymous message link\n" +
        "\t> Set expiry date for anonymous links\n" +
        "\t> Create custom URLs\n" +
        "\t> Regenerate or create a new anonymous link anytime\n" +
        "\t>Delete \n" +
        "TechStack : \n" +
        "\t Frontend : ReactJS, Tailwind CSS\n" +
        "\t Backend : Node.js, Express.js, WebSockets\n" +
        "\t Database : MongoDB\n" +
        "\t Authentication : JWT, Google OAuth\n" +
        "Future Enhancements : \n" +
        "-> Message moderation and spam prevention\n" +
        "-> Optional message reactions or replies\n" +
        "-> Analytics on received messages\n",
    ],

    [
        "currency-converter",
        "\t----------------------\n" +
        "\t Currency Converter \n" +
        "\t----------------------\n" +
        "\tThe Currency Converter is a web application that allows users to convert between various international currencies in real-time.It uses <b>two APIs</b> — one for <b>real-time exchange rates</b> and another for <b>fetching country flags</b> to enhance the user experience.\n" +
        "\nLive Demo: <a href='https://currency-convertor-puneeth.vercel.app/' target='_blank' class='text-blue-400 underline'>Currency Converter</a>\nGithub : <a href='https://github.com/nameispuneeth/GPA_Calculator' target='_blank' class='text-blue-400 underline'>GPA Calculator</a>" +
        "\nFeatures: \n" +
        "\t> Real-time currency conversion using live data.\n" +
        "\t> Automatic flag updates for selected currencies.\n" +
        "\t> Fast, responsive, and mobile-friendly interface.\n" +
        "\t> Graphical Representaion of SGPAs using charts. \n" +
        "\t>Easy and intuitive dropdown-based currency selection.\n" +
        "\nTechStack : \n" +
        "\tFrontend → HTML, CSS, JavaScript<br>" +
        "\tAPIs → ExchangeRate API & Flags API<br>" +
        "\tDeployment → Vercel<br>",
    ],
]);

export const commands = new Map([
    [
        "nameiz",
        `
            <pre style="font-family: monospace; font-variant-ligatures: none;">
 ____                        _   _     
|  _ \\ _   _ _ __   ___  ___| |_| |__  
| |_) | | | | '_ \\ / _ \\/ _ \\ __| '_ \\ 
|  __/| |_| | | | |  __/  __/ |_| | | |
|_|    \\__,_|_| |_|\\___|\\___|\\__|_| |_|
            </pre>
            `,
    ],
    [
        "whoami",
        "Hey👋! I'm <b class='text-red-600'>Puneeth Kumar</b>, a passionate software developer currently pursuing my final year in Computer Science Engineering at RGUKT-RKV. \nI’ve always loved messing around with code and spending late nights debugging it. I also love to solve coding problems on platforms like LeetCode and GeeksforGeeks and spending a hell of a time fixing bugs and tle issues, and have earned multiple badges along the way.\nI’m always eager to learn something new and build projects that are actually useful." + "\nAs a Full Stack AI Intern at <b class='text-green-600'>Hitloop</b>, I've shipped 50+ production features (110 PRs merged), cut code execution time by 83%, built the ATS coding round end to end, and secured the platform with Redis-backed auth and tenant-scoped APIs.\n",
    ],
    [
        "edu-logs",
        "<br/><p class='text-base font-extrabold'>Education</p>" +
        "----------<br>" +
        "<b>B.Tech</b> : Computer Science Engineering - RGUKT-RK Valley (2023 - Present) - 8.35 CGPA\n" +
        "<b>PUC</b> : RGUKT-RK Valley (2021 - 2023) - 9.7 CGPA<br>" +
        "<b>Secondary Schooling</b> : Basavaraja Govt. High School (2016 - 2021) - 10.0 CGPA<br>" +
        "\nup to date, audited 3 degrees in 2s\n" +
        "0 education logs missed\n",
    ],
    [
        "exp compose up",
        "<br/><p class='text-base font-extrabold'>Experience</p>" +
        "----------<br>" +
        "<b class='text-green-500'>AI.Prof</b> — Hyderabad (May 2026 - Present)\n\n" +
        "\t> Built and shipped 50+ production features, including a code submission pipeline that cut execution time by up to 83% through batching, async handling, and early termination.\n" +
        "\t> Implemented MySQL-backed execution for the SQL Playground and optimized MongoDB storage, reducing document size by 10x.\n" +
        "\t> Automated driver-code and starter-code generation across all languages, backing 150 validated coding problems.\n" +
        "\t> Revamped the ATS and AmbitOS UI across 74 screens with reusable components, TanStack Query caching, and Server-Sent Events, and cut audit-log payloads by 96% with server-side pagination.\n" +
        "\t> Built the ATS coding round end to end, with batched test execution, keystroke-level session replay for recruiters, and proctoring telemetry feeding an automated integrity score.\n" +
        "\t> Replaced JWT with Redis-backed tokens, secured the Careers pipeline with rate limiting and Turnstile, and scoped 90 API endpoints by tenant.\n" +
        "\t> <b>110 PRs merged.</b>\n",
    ],
    [
        "git contact",
        ">>> Accessing contact directory......\n" +
        "Email: <a href='mailto:puneethkumarkaramala@gmail.com' class='text-blue-400 underline'>puneethkumarkaramala@gmail.com</a><br>" +
        "Phone: +917416558950<br>" +
        "GitHub: <a href='https://github.com/nameispuneeth' target='_blank' class='text-blue-400 underline'>nameispuneeth</a><br/>" +
        "LinkedIn: <a href='https://www.linkedin.com/in/puneeth0121/' target='_blank' class='text-blue-400 underline'>puneeth0121</a><br/>" +
        "X (Formerly Twitter) : <a href='https://x.com/nameizpuneeth' target='_blank' class='text-blue-400 underline'>nameizpuneeth</a><br/>" +
        ">>> Contact directory loaded successfully",
    ],
    [
        "npm get coding-profiles",
        ">>> Fetching Coding Profiles......\n" +
        "Leetcode: <a href='https://leetcode.com/nameispuneeth' target='_blank' class='text-blue-400 underline'>nameispuneeth</a><br>" +
        "GeeksForGeeks: <a href='https://www.geeksforgeeks.org/user/pun3eth_/' target='_blank' class='text-blue-400 underline'>pun3eth_</a><br/>" +
        "Coding Ninjas: <a href='https://www.naukri.com/code360/profile/puneethkumar' target='  _blank' class='text-blue-400 underline'>puneethkumar</a><br/>" +
        "Hacker Rank: <a href='https://www.hackerrank.com/profile/puneeth0121' target='  _blank' class='text-blue-400 underline'>puneeth0121</a><br/>" +
        ">>> Coding Profiles Fetched in <b class='text-green-500'>2580ms</b>.",
    ],
    [
        "sudo apt skills",
        "<b>Skills :</b>\n" +
        "<b>Languages : </b> C++, Python, JavaScript\n" +
        "<b>Frontend : </b>HTML, ReactJS, ReactNative, CSS, TailWind CSS, Bootstrap\n" +
        "<b>Backend : </b> Node.js, Express.js\n" +
        "<b>Databases : </b> MongoDB, MySQL\n" +
        "<b>Tools : </b> Git, GitHub, Rest APIs, Vercel, Netlify, JWT, Bcrypt\n",
    ],
    [
        "cd projects",
        ">>> Switching To Projects Directory.....<br/>" +
        `> Located  Repositories : <br/>\t<b class='text-green-500'>1.codebite<br/>\t2.civiq<br>\t3.anonmes<br/>\t4.currency-converter</b><br/>` +
        ">>> Run Project Name For Details",
    ],
    [
        "resume --fetch",
        "\n>>> Fetching Resume.... \n\n0.00s\t<b class='text-green-500'>[.....................]</b>\t0%",
    ],
]);
